import React, { useState, useEffect } from "react";
import "./Task.css";

interface WeekDate {
  date: string;
  displayDate: string;
  dayNumber: number;
}

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: { date: string; time: string; description: string }) => void;
  weekDates: WeekDate[];
  mode: "edit" | "add";
  task?: {
    date: string;
    time: string;
    description: string;
    id: string;
  } | null;
  onDelete?: (task: string) => void; // ?
}

function TaskModal({
  isOpen,
  onClose,
  onSave,
  weekDates,
  mode,
  task,
  onDelete,
}: TaskModalProps) {
  const initialDate = task?.date ?? "";
  const initialTime = task?.time ?? "";
  const initialDescription = task?.description ?? "";

  const timeOptions = Array.from({ length: 16 }, (_, i) => {
    const hour = 8 + i;
    return `${String(hour).padStart(2, "0")}:00`;
  });

  const [date, setDate] = useState(initialDate);
  const [time, setTime] = useState(initialTime);
  const [description, setDescription] = useState(initialDescription);

  useEffect(() => {
    if (isOpen) {
      setDate(initialDate);
      setTime(initialTime);
      setDescription(initialDescription);
    }
  }, [isOpen, task]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (date && time && description?.trim()) {
      onSave({ date, time, description: description.trim() });
      setDate(initialDate);
      setTime(initialTime);
      setDescription(initialDescription);
      onClose();
    }
  };

  const handleDelete = () => {
    if (task && window.confirm("Вы уверены, что хотите удалить эту задачу?")) {
      onDelete?.(task.id); // проверка нужна????
      onClose();
    }
  };

  const handleClose = () => {
    setDate(initialDate);
    setTime(initialTime);
    setDescription(initialDescription);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">
            {mode === "add" ? "Добавить" : "Редактировать"} задачу
          </h2>
          <button className="modal-close" onClick={handleClose}>
            ×
          </button>
        </div>
        <form className="modal-form" onSubmit={handleSave}>
          <div className="form-group">
            <label htmlFor="date" className="form-label">
              Дата
            </label>
            <select
              id="date"
              className="form-select"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            >
              <option value="">Выберите дату</option>
              {weekDates.map((weekDate) => (
                <option key={weekDate.date} value={weekDate.date}>
                  {weekDate.displayDate}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="time" className="form-label">
              Время
            </label>
            <select
              id="time"
              className="form-select"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              required
            >
              <option value="">Выберите время</option>
              {timeOptions.map((timeOption) => (
                <option key={timeOption} value={timeOption}>
                  {timeOption}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="description" className="form-label">
              Описание задачи
            </label>
            <textarea
              id="description"
              className="form-textarea"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Введите описание задачи..."
              rows={4}
              required
            />
          </div>
          <div className="modal-actions">
            {mode === "edit" ? (
              <button
                type="button"
                className="btn-delete"
                onClick={handleDelete}
              >
                Удалить
              </button>
            ) : (
              ""
            )}
            <button type="button" className="btn-cancel" onClick={handleClose}>
              Отмена
            </button>
            <button type="submit" className="btn-save">
              Сохранить
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TaskModal;
