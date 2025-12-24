import "./Header.css";
import TaskModal from "./Task";
import { addDays, format } from "date-fns";
import { ru } from "date-fns/locale";
import { useDispatch } from "react-redux";
import { addTask } from "../features/tasks/tasksSlice";

interface HeaderProps {
  currentWeekStart: Date;
  onPreviousWeek: () => void;
  onNextWeek: () => void;
  isModalOpen: boolean;
  setIsModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setSelectedTask: React.Dispatch<React.SetStateAction<any>>;
  selectedTask: {
    date: string;
    time: string;
    description: string;
    id: string;
  } | null;
}

function Header({
  currentWeekStart,
  onPreviousWeek,
  onNextWeek,
  isModalOpen,
  setIsModalOpen,
  setSelectedTask,
  selectedTask,
}: HeaderProps) {
  const getWeekDates = () => {
    return Array.from({ length: 7 }, (_, i) => {
      const date = addDays(currentWeekStart, i);
      return {
        date: format(date, "yyyy-MM-dd"),
        displayDate: format(date, "d MMMM", { locale: ru }),
        dayNumber: date.getDate(),
      };
    });
  };

  const weekDates = getWeekDates();

  const dispatch = useDispatch();

  const handleSaveTask = (task: {
    date: string;
    time: string;
    description: string;
  }) => {
    dispatch(addTask(task));
  };

  const dateRange = `${format(currentWeekStart, "d MMMM", {
    locale: ru,
  })} - ${format(addDays(currentWeekStart, 6), "d MMMM", { locale: ru })}`;

  const year = `${format(currentWeekStart, "yyyy")}`;

  return (
    <header className="header">
      <h1 className="header__title">Расписание для пунктуальных, {year} год</h1>
      <div className="header__main">
        <p className="header__date">{dateRange}</p>
        <div className="header__actions">
          <div className="header__buttons">
            <button className="button__back" onClick={onPreviousWeek}>
              Предыдущую неделю
            </button>
            <button className="button__next" onClick={onNextWeek}>
              Следующую неделю
            </button>
          </div>
          <button
            onClick={() => {
              setSelectedTask({
                date: "",
                time: "",
                description: "",
              });
              setIsModalOpen(true);
            }}
            className="button__add"
          >
            Добавить задачу
          </button>
          <TaskModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onSave={handleSaveTask}
            weekDates={weekDates}
            mode="add"
            task={selectedTask}
          />
        </div>
      </div>
    </header>
  );
}

export default Header;
