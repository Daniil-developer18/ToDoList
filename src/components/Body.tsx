import React, { useState } from "react";
import "./Body.css";
import { addDays, eachDayOfInterval, format } from "date-fns";
import { ru } from "date-fns/locale";
import { useAppSelector } from "../app/store/store";
import type { Task } from "../features/tasks/tasksSlice";
import { useDispatch } from "react-redux";
import { updateTask, deleteTask } from "../features/tasks/tasksSlice";
import TaskModal from "./Task";

interface BodyProps {
  currentWeekStart: Date;
  setIsModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setSelectedTask: React.Dispatch<React.SetStateAction<any>>;
}

function Body({
  currentWeekStart,
  setIsModalOpen,
  setSelectedTask,
}: BodyProps) {
  const monthName =
    format(currentWeekStart, "LLL", {
      locale: ru,
    }) === format(addDays(currentWeekStart, 6), "LLL", { locale: ru })
      ? `${format(currentWeekStart, "LLL", {
          locale: ru,
        })}`
      : `${format(currentWeekStart, "LLL", {
          locale: ru,
        })} - ${format(addDays(currentWeekStart, 6), "LLL", { locale: ru })}`;
  const dispatch = useDispatch();
  const tasks = useAppSelector((state) => state.tasksReducer.tasks);
  const hours = [
    "08:00",
    "09:00",
    "10:00",
    "11:00",
    "12:00",
    "13:00",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00",
    "22:00",
    "23:00",
  ];

  const [editableTask, setEditableTask] = useState<Task | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const getTasks = (dateString: string, time: string): Task[] => {
    return tasks.filter(
      (task) => task.date === dateString && task.time === time
    );
  };

  const weekDays = eachDayOfInterval({
    start: currentWeekStart,
    end: addDays(currentWeekStart, 6),
  }).map((date) => ({
    weekDay: format(date, "EEEEEE", { locale: ru }),
    dayNumber: date.getDate(),
    dateString: format(date, "yyyy-MM-dd", { locale: ru }),
    displayDate: format(date, "d MMMM", { locale: ru }),
  }));

  const handleTaskClick = (task: Task) => {
    setEditableTask(task);
    setIsEditModalOpen(true);
  };

  const handleUpdateTask = (task: Task) => {
    dispatch(updateTask(task));
  };

  const handleDeleteTask = (taskId: string) => {
    dispatch(deleteTask(taskId));
  };

  return (
    <div className="body">
      <h1 className="month-name">{monthName}</h1>
      <section>
        <div className="week-grid">
          <span className="week-label">Week</span>
          {weekDays.map((day) => (
            <div key={day.dayNumber} className="day-cell">
              <span className="day-number">{day.dayNumber}</span>
              <br />
              <span className="day-name">{day.weekDay}</span>
            </div>
          ))}
        </div>

        <div className="schedule-grid">
          {hours.map((hour) => (
            <React.Fragment key={hour}>
              <div className="time-cell">{hour}</div>
              {weekDays.map((day) => {
                const slotTasks = getTasks(day.dateString, hour);
                return (
                  <button
                    key={`${day.dayNumber}-${hour}`}
                    className="slot-cell"
                    onClick={() => {
                      setSelectedTask({
                        date: day.dateString,
                        time: hour,
                        description: "",
                      });
                      setIsModalOpen(true);
                    }}
                  >
                    {slotTasks.length > 0 && (
                      <div className="task-item">
                        {slotTasks.map((task) => (
                          <div
                            key={task.id}
                            className="task-content"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleTaskClick(task);
                            }} //
                            title={task.description} //
                          >
                            {task.description}
                          </div>
                        ))}
                      </div>
                    )}
                  </button>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </section>
      <TaskModal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setEditableTask(null);
        }}
        onSave={(task) => {
          if (editableTask) {
            handleUpdateTask({ ...task, id: editableTask.id });
          }
        }}
        onDelete={handleDeleteTask}
        mode="edit"
        task={editableTask}
        weekDates={weekDays.map((day) => ({
          date: day.dateString,
          displayDate: day.displayDate,
          dayNumber: day.dayNumber,
        }))}
      />
    </div>
  );
}

export default Body;
