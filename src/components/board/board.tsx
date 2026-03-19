import { DragDropContext } from "@hello-pangea/dnd";
import Column from "./column";
import { Box, CircularProgress } from "@mui/material";
import useUpdateTask from "../../hooks/useUpdateTask";
import useGetTasks from "../../hooks/useGetTasks";
import { useEffect, useState } from "react";
import type { DragEndResult } from "../../types/task";
import type { UpdateTaskBody } from "../../types/updateTask";
import { useTaskStore } from "../../store/taskStore";
import usePostTask from "../../hooks/usePostTask";
import AddTaskModel from "../Models/AddTaskModel";

export default function Board() {
  const [activeTaskColumn, setActiveTaskColumn] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Get state and actions from Zustand store
  const columns = useTaskStore((state) => state.columns);
  const setColumns = useTaskStore((state) => state.setColumns);
  const moveTask = useTaskStore((state) => state.moveTask);
  const reorderTask = useTaskStore((state) => state.reorderTask);
  const debouncedSearchQuery = useTaskStore((state) => state.debouncedSearchQuery);

  // Fetch tasks for each column
  const backlogQuery = useGetTasks("backlog", debouncedSearchQuery);
  const inProgressQuery = useGetTasks("inProgress", debouncedSearchQuery);
  const reviewQuery = useGetTasks("review", debouncedSearchQuery);
  const doneQuery = useGetTasks("done", debouncedSearchQuery);

  const { mutate: updateTask } = useUpdateTask();
  const { mutate: postTask } = usePostTask();

  const isBackgroundRefetching =
    (backlogQuery.isFetching && !backlogQuery.isFetchingNextPage && !backlogQuery.isLoading) ||
    (inProgressQuery.isFetching && !inProgressQuery.isFetchingNextPage && !inProgressQuery.isLoading) ||
    (reviewQuery.isFetching && !reviewQuery.isFetchingNextPage && !reviewQuery.isLoading) ||
    (doneQuery.isFetching && !doneQuery.isFetchingNextPage && !doneQuery.isLoading);

  // Update columns state when queries complete
  useEffect(() => {
    // Prevent brief UI snap-back (flicker) during background refetch after drag/drop.
    // We still want to sync when fetching next pages (infinite scroll), so we only skip
    // non-pagination refetches.
    if (isBackgroundRefetching) return;

    const backlogData =
      backlogQuery.data?.pages.flatMap((page) => page.data) ?? [];
    const inProgressData =
      inProgressQuery.data?.pages.flatMap((page) => page.data) ?? [];
    const reviewData =
      reviewQuery.data?.pages.flatMap((page) => page.data) ?? [];
    const doneData = doneQuery.data?.pages.flatMap((page) => page.data) ?? [];

    setColumns({
      backlog: {
        name: "backlog",
        items: backlogData || [],
        serverData: backlogQuery,
      },
      inProgress: {
        name: "inProgress",
        items: inProgressData || [],
        serverData: inProgressQuery,
      },
      review: {
        name: "review",
        items: reviewData || [],
        serverData: reviewQuery,
      },
      done: { 
        name: "done", 
        items: doneData || [], 
        serverData: doneQuery 
      },
    });
  }, [
    backlogQuery.data,
    inProgressQuery.data,
    reviewQuery.data,
    doneQuery.data,
    debouncedSearchQuery,
    isBackgroundRefetching,
    setColumns,
  ]);

  const handleOpenModalForColumn = (columnId: string) => {
    setActiveTaskColumn(columnId);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setActiveTaskColumn(null);
  };

  const handleModalSubmit = (data: any) => {
    const column = (activeTaskColumn || data.column) as keyof typeof columns;
    const existing = useTaskStore.getState().columns[column]?.items ?? [];
    const lastPos = existing.reduce<number>((max, t: any) => Math.max(max, Number(t?.position ?? 0)), 0);
    const position = Math.max(lastPos > 0 ? lastPos + 1000 : 1000, Date.now());

    postTask({ ...data, column, position });
  };

  const calculatePosition = (items: any[], index: number) => {
    if (index === 0) {
      return (items[1]?.position ?? 2000) - 1000;
    } else if (index === items.length - 1) {
      const prevPosition = items[index - 1]?.position ?? 0;
      return prevPosition + 1000;
    } else {
      const before = items[index - 1]?.position ?? 0;
      const after = items[index + 1]?.position ?? before + 2000;
      return (before + after) / 2;
    }
  };

  const onDragEnd = (result: DragEndResult) => {
    if (!result.destination) return;
    
    const { source, destination } = result;

    if (source.droppableId !== destination.droppableId) {
      // Move between columns
      moveTask(
        source.droppableId as any,
        destination.droppableId as any,
        source.index,
        destination.index
      );

      const freshColumns = useTaskStore.getState().columns;
      const destColumn = freshColumns[destination.droppableId as keyof typeof freshColumns];
      const destItems = destColumn.items;
      const newPosition = calculatePosition(destItems, destination.index);

      updateTask({
        body: {
          id: result.draggableId,
          column: destination.droppableId,
          position: newPosition,
        } as UpdateTaskBody,
        prevColumn: source.droppableId as any,
      });
    } else {
      // Reorder within same column
      reorderTask(source.droppableId as any, source.index, destination.index);

      const freshColumns = useTaskStore.getState().columns;
      const column = freshColumns[source.droppableId as keyof typeof freshColumns];
      const copiedItems = column.items;
      const newPosition = calculatePosition(copiedItems, destination.index);

      updateTask({
        body: {
          id: result.draggableId,
          position: newPosition,
        } as UpdateTaskBody,
        invalidateQueryTriger: false,
      });
    }
  };

  // Loading state
  const isLoading =
    backlogQuery.isLoading ||
    inProgressQuery.isLoading ||
    reviewQuery.isLoading ||
    doneQuery.isLoading;

  if (isLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "80vh",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <DragDropContext onDragEnd={(result) => onDragEnd(result as any)}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-start",
          gap: { xs: 2, sm: 3 },
          height: "100%",
          alignItems: "flex-start",
        }}
      >
        {Object.entries(columns).map(([columnId, columnData]) => (
          <Column
            key={columnId}
            columnId={columnId}
            columnHeader={columnData.name}
            items={columnData.items}
            serverData={columnData.serverData}
            onAddTask={() => handleOpenModalForColumn(columnId)}
          />
        ))}
      </Box>

      <AddTaskModel
        open={isModalOpen}
        onClose={handleCloseModal}
        handleModalSubmit={handleModalSubmit}
        initialColumn={activeTaskColumn || "backlog"}
        lockStatus
      />
    </DragDropContext>
  );
}