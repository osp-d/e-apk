"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/shared/ui/card";
import { Button } from "@/src/shared/ui/button";
import { Input } from "@/src/shared/ui/input";
import { Select } from "@/src/shared/ui/select";

type AttendanceRecord = {
  id: number;
  fullName: string;
  class: string;
  action: "Пришёл" | "Ушёл" | "Отсутствует";
  date: string;
};

const mockData: AttendanceRecord[] = [
  {
    id: 1,
    fullName: "Иванов Иван Иванович",
    class: "10А",
    action: "Пришёл",
    date: "06.10.2025 08:15",
  },
  {
    id: 2,
    fullName: "Петрова Мария Сергеевна",
    class: "10А",
    action: "Пришёл",
    date: "06.10.2025 08:20",
  },
  {
    id: 3,
    fullName: "Сидоров Петр Александрович",
    class: "9Б",
    action: "Отсутствует",
    date: "06.10.2025 08:30",
  },
  {
    id: 4,
    fullName: "Козлова Анна Дмитриевна",
    class: "11В",
    action: "Пришёл",
    date: "06.10.2025 08:10",
  },
  {
    id: 5,
    fullName: "Морозов Дмитрий Викторович",
    class: "10А",
    action: "Ушёл",
    date: "06.10.2025 14:00",
  },
  {
    id: 6,
    fullName: "Васильева Елена Ивановна",
    class: "9Б",
    action: "Пришёл",
    date: "06.10.2025 08:25",
  },
  {
    id: 7,
    fullName: "Смирнов Алексей Петрович",
    class: "11В",
    action: "Пришёл",
    date: "06.10.2025 08:18",
  },
  {
    id: 8,
    fullName: "Новикова Ольга Михайловна",
    class: "10А",
    action: "Отсутствует",
    date: "06.10.2025 08:30",
  },
];

export default function Dashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterClass, setFilterClass] = useState("Все");
  const [filterAction, setFilterAction] = useState("Все");

  const uniqueClasses = [
    "Все",
    ...new Set(mockData.map((record) => record.class)),
  ];
  const uniqueActions = ["Все", "Пришёл", "Ушёл", "Отсутствует"];

  const classOptions = uniqueClasses.map((cls) => ({
    value: cls,
    label: cls === "Все" ? "Все классы" : `Класс ${cls}`,
  }));

  const actionOptions = uniqueActions.map((action) => ({
    value: action,
    label: action === "Все" ? "Все действия" : action,
  }));

  const filteredData = mockData.filter((record) => {
    const matchesSearch = record.fullName
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesClass = filterClass === "Все" || record.class === filterClass;
    const matchesAction =
      filterAction === "Все" || record.action === filterAction;
    return matchesSearch && matchesClass && matchesAction;
  });

  const getActionColor = (action: string) => {
    switch (action) {
      case "Пришёл":
        return "text-green-600 bg-green-50 dark:text-green-400 dark:bg-green-950/30";
      case "Ушёл":
        return "text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-950/30";
      case "Отсутствует":
        return "text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-950/30";
      default:
        return "text-gray-600 bg-gray-50 dark:text-gray-400 dark:bg-gray-950/30";
    }
  };

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
            Посещаемость
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Отслеживание посещаемости учащихся в реальном времени
          </p>
        </div>

        <Card className="border-none shadow-lg">
          <CardHeader className="border-b border-gray-200 dark:border-gray-700">
            <CardTitle className="text-xl">Журнал посещаемости</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4 mb-6">
              <Input
                placeholder="Поиск по ФИО..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Select
                  value={filterClass}
                  onValueChange={setFilterClass}
                  options={classOptions}
                />
                <Select
                  value={filterAction}
                  onValueChange={setFilterAction}
                  options={actionOptions}
                />
              </div>
            </div>

            <div className="hidden md:block overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-900/50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                      ФИО
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                      Класс
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                      Действие
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                      Дата и время
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-950 divide-y divide-gray-200 dark:divide-gray-800">
                  {filteredData.length > 0 ? (
                    filteredData.map((record) => (
                      <tr
                        key={record.id}
                        className="hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-colors"
                      >
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900 dark:text-white">
                            {record.fullName}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-700 dark:text-gray-300 font-medium">
                            {record.class}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${getActionColor(
                              record.action
                            )}`}
                          >
                            {record.action}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                          {record.date}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4} className="px-6 py-12 text-center">
                        <div className="flex flex-col items-center gap-2">
                          <div className="text-gray-400 dark:text-gray-600">
                            <svg
                              className="w-12 h-12"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1.5}
                                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                              />
                            </svg>
                          </div>
                          <p className="text-sm text-gray-500 dark:text-gray-500">
                            Записи не найдены
                          </p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="md:hidden space-y-3">
              {filteredData.length > 0 ? (
                filteredData.map((record) => (
                  <div
                    key={record.id}
                    className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-950 p-4 space-y-3"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          {record.fullName}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          Класс {record.class}
                        </p>
                      </div>
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${getActionColor(
                          record.action
                        )}`}
                      >
                        {record.action}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-400">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      {record.date}
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center gap-3 py-12 text-center">
                  <div className="text-gray-400 dark:text-gray-600">
                    <svg
                      className="w-12 h-12"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-500">
                    Записи не найдены
                  </p>
                </div>
              )}
            </div>

            <div className="mt-4 flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
              <div>
                Показано{" "}
                <span className="font-semibold text-gray-900 dark:text-white">
                  {filteredData.length}
                </span>{" "}
                из{" "}
                <span className="font-semibold text-gray-900 dark:text-white">
                  {mockData.length}
                </span>{" "}
                записей
              </div>
              <Button variant="outline" size="sm">
                Экспорт
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
