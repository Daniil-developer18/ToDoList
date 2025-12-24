import { useState } from "react";
import Header from "../components/Header";
import Body from "../components/Body";
import { startOfWeek, addWeeks } from "date-fns";
import { ru } from "date-fns/locale";

function SchedulePage() {
  const [selectedTask, setSelectedTask] = useState<{
    date: string;
    time: string;
    description: string;
    id: string;
  } | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentWeekStart, setCurrentWeekStart] = useState(() =>
    startOfWeek(new Date(), { weekStartsOn: 1, locale: ru })
  );

  const goToPreviousWeek = () => {
    setCurrentWeekStart((prev) => addWeeks(prev, -1));
  };

  const goToNextWeek = () => {
    setCurrentWeekStart((prev) => addWeeks(prev, 1));
  };

  return (
    <>
      <Header
        currentWeekStart={currentWeekStart}
        onPreviousWeek={goToPreviousWeek}
        onNextWeek={goToNextWeek}
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        setSelectedTask={setSelectedTask}
        selectedTask={selectedTask}
      />
      <Body
        currentWeekStart={currentWeekStart}
        setIsModalOpen={setIsModalOpen}
        setSelectedTask={setSelectedTask}
      />
    </>
  );
}

export default SchedulePage;
