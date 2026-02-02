'use client';

import { useState, useEffect, useMemo } from 'react';

const CUTOFF_HOUR = 16;
const MEAL_PRICE = 25000; // VND per meal

// Helper to check if a date is available for registration
const isDateAvailable = (dayDate: Date, now: Date): boolean => {
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const checkDate = new Date(dayDate.getFullYear(), dayDate.getMonth(), dayDate.getDate());

    if (checkDate < today) return false;
    if (checkDate.getTime() === today.getTime() && now.getHours() >= CUTOFF_HOUR) return false;
    return true;
};

// Check if date is today
const isToday = (dayDate: Date, now: Date): boolean => {
    return (
        dayDate.getDate() === now.getDate() &&
        dayDate.getMonth() === now.getMonth() &&
        dayDate.getFullYear() === now.getFullYear()
    );
};

// Get number of days in a month
const getDaysInMonth = (year: number, month: number): number => {
    return new Date(year, month + 1, 0).getDate();
};

// Get the day of week for the first day of month (0 = Sunday, 1 = Monday, etc.)
const getFirstDayOfMonth = (year: number, month: number): number => {
    return new Date(year, month, 1).getDay();
};

// Icons
const ChevronLeft = ({ className = "w-4 h-4" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M15 18l-6-6 6-6" />
    </svg>
);

const ChevronRight = ({ className = "w-4 h-4" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M9 18l6-6-6-6" />
    </svg>
);

const ChevronDown = ({ className = "w-4 h-4" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M6 9l6 6 6-6" />
    </svg>
);

const UtensildIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z" />
    </svg>
);

const XIcon = ({ className = "w-3 h-3" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
    </svg>
);

const CheckIcon = ({ className = "w-3 h-3" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
    </svg>
);

const PlusIcon = ({ className = "w-3 h-3" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
    </svg>
);

// Sun icon - matches design: circle with radiating lines
const SunIcon = ({ className = "w-3.5 h-3.5" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
        <circle cx="8" cy="8" r="2" fill="currentColor" />
        <path d="M8 1v2M8 13v2M1 8h2M13 8h2M3.05 3.05l1.4 1.4M11.55 11.55l1.4 1.4M3.05 12.95l1.4-1.4M11.55 4.45l1.4-1.4" />
    </svg>
);

// Moon icon - matches design: crescent shape
const MoonIcon = ({ className = "w-3.5 h-3.5" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M13.5 9.5c-1.5 1.5-4 2-6 1s-3-3-2.5-5c-2 1-3 3.5-2.5 6 .5 2.5 3 4.5 5.5 4.5s4.5-1.5 5.5-4c.5-1 .5-2 0-2.5z" fill="currentColor" />
    </svg>
);

const MoneyIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
    </svg>
);

// Types
type MealState = 'eaten' | 'skipped' | 'missed' | 'registered' | 'available' | null;

interface DayData {
    day: number;
    date: Date;
    disabled?: boolean;
    prevMonth?: boolean;
    nextMonth?: boolean;
    lunch: MealState;
    dinner: MealState;
}

// Generate calendar data for any month
const generateCalendarData = (year: number, month: number, now: Date): DayData[] => {
    const data: DayData[] = [];
    const daysInMonth = getDaysInMonth(year, month);
    const firstDayOfMonth = getFirstDayOfMonth(year, month);

    // Adjust for Monday start (0 = Monday, 6 = Sunday)
    const adjustedFirstDay = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;

    // Previous month days
    const prevMonth = month === 0 ? 11 : month - 1;
    const prevYear = month === 0 ? year - 1 : year;
    const daysInPrevMonth = getDaysInMonth(prevYear, prevMonth);

    for (let i = adjustedFirstDay - 1; i >= 0; i--) {
        const day = daysInPrevMonth - i;
        data.push({
            day,
            date: new Date(prevYear, prevMonth, day),
            prevMonth: true,
            disabled: true,
            lunch: null,
            dinner: null
        });
    }

    // Current month days
    for (let d = 1; d <= daysInMonth; d++) {
        const date = new Date(year, month, d);
        const available = isDateAvailable(date, now);
        const isTodayDate = isToday(date, now);

        if (!available && !isTodayDate) {
            // Past days - simulate some random states for demo
            const random = (d * 7) % 10;
            if (random < 6) {
                data.push({ day: d, date, lunch: 'eaten', dinner: 'eaten' });
            } else if (random < 8) {
                data.push({ day: d, date, lunch: 'eaten', dinner: 'missed' });
            } else {
                data.push({ day: d, date, lunch: 'skipped', dinner: 'missed' });
            }
        } else if (isTodayDate) {
            data.push({ day: d, date, lunch: 'registered', dinner: 'available' });
        } else {
            // Future days - available for registration
            data.push({ day: d, date, lunch: 'available', dinner: 'available' });
        }
    }

    // Next month days to complete the grid (6 rows x 7 days = 42)
    const totalCells = 42;
    const remaining = totalCells - data.length;
    const nextMonth = month === 11 ? 0 : month + 1;
    const nextYear = month === 11 ? year + 1 : year;

    for (let d = 1; d <= remaining; d++) {
        data.push({
            day: d,
            date: new Date(nextYear, nextMonth, d),
            nextMonth: true,
            disabled: true,
            lunch: null,
            dinner: null
        });
    }

    return data;
};

// Calculate KPI from calendar data
// Note: totalMissed only counts 'skipped' (red X) - meals that were registered but user didn't show up
// 'missed' (gray X) = not registered, doesn't count towards penalty
const calculateKPI = (calendarData: DayData[]) => {
    let totalEaten = 0;
    let totalSkipped = 0; // Only red X (skipped)
    let totalRegistered = 0;

    calendarData.forEach(day => {
        if (day.prevMonth || day.nextMonth || day.disabled) return;

        // Count lunch
        if (day.lunch === 'eaten') totalEaten++;
        else if (day.lunch === 'skipped') totalSkipped++;
        else if (day.lunch === 'registered') totalRegistered++;

        // Count dinner
        if (day.dinner === 'eaten') totalEaten++;
        else if (day.dinner === 'skipped') totalSkipped++;
        else if (day.dinner === 'registered') totalRegistered++;
    });

    const totalCost = totalEaten * MEAL_PRICE;

    return { totalEaten, totalSkipped, totalRegistered, totalCost };
};

// Format number with leading zero
const formatNumber = (num: number): string => {
    return num.toString().padStart(2, '0');
};

// Format currency
const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('vi-VN').format(amount);
};

// Vietnamese month names
const MONTH_NAMES = [
    'Tháng 01', 'Tháng 02', 'Tháng 03', 'Tháng 04',
    'Tháng 05', 'Tháng 06', 'Tháng 07', 'Tháng 08',
    'Tháng 09', 'Tháng 10', 'Tháng 11', 'Tháng 12'
];

// Day cell component
const DayCell = ({
    data,
    now,
    onToggle
}: {
    data: DayData;
    now: Date;
    onToggle: (day: number, meal: 'lunch' | 'dinner') => void;
}) => {
    const { day, date, disabled, prevMonth, nextMonth, lunch, dinner } = data;

    const available = !prevMonth && !nextMonth && !disabled && isDateAvailable(date, now);
    const isTodayDate = !prevMonth && !nextMonth && isToday(date, now);

    const getBgClass = () => {
        if (prevMonth || nextMonth || disabled) return 'bg-gray-100';
        if (!available && !isTodayDate) return 'bg-gray-50';
        return 'bg-white shadow-sm';
    };

    const getButton = (type: MealState, meal: 'lunch' | 'dinner') => {
        if (prevMonth || nextMonth || disabled) return null;

        if (!available && !isTodayDate) {
            if (type === 'eaten') {
                return (
                    <div className="w-10 h-10 bg-emerald-500 rounded-md flex items-center justify-center">
                        <UtensildIcon className="w-5 h-5 text-white" />
                    </div>
                );
            }
            if (type === 'skipped') {
                return (
                    <div className="w-10 h-10 bg-red-500 rounded-md flex items-center justify-center">
                        <XIcon className="w-5 h-5 text-white" />
                    </div>
                );
            }
            if (type === 'missed') {
                return (
                    <div className="w-10 h-10 bg-gray-300 rounded-md flex items-center justify-center">
                        <XIcon className="w-5 h-5 text-gray-500" />
                    </div>
                );
            }
            return (
                <div className="w-10 h-10 bg-gray-300 rounded-md flex items-center justify-center">
                    <XIcon className="w-5 h-5 text-gray-500" />
                </div>
            );
        }

        if (type === 'registered') {
            return (
                <button
                    onClick={() => onToggle(day, meal)}
                    className="w-10 h-10 bg-blue-500 rounded-md flex items-center justify-center cursor-pointer hover:bg-blue-600 transition-colors"
                >
                    <CheckIcon className="w-5 h-5 text-white" />
                </button>
            );
        }

        return (
            <button
                onClick={() => onToggle(day, meal)}
                className="w-10 h-10 bg-gray-200 rounded-md flex items-center justify-center cursor-pointer hover:bg-gray-300 transition-colors"
            >
                <PlusIcon className="w-5 h-5 text-gray-500" />
            </button>
        );
    };

    return (
        <div className={`${getBgClass()} rounded-lg border border-gray-200 p-2.5 min-h-[100px] relative flex flex-col ${!available && !prevMonth && !nextMonth && !disabled && !isTodayDate ? 'opacity-70' : ''}`}>
            {/* Top row: Date number + indicator dots */}
            <div className="flex items-start justify-between">
                <div className={`text-base font-semibold ${prevMonth || nextMonth || disabled ? 'text-gray-400' : available || isTodayDate ? 'text-gray-800' : 'text-gray-500'}`}>
                    {day}
                </div>
                {isTodayDate && (
                    <span className="bg-blue-500 text-white text-[10px] px-1.5 py-0.5 rounded font-medium">
                        TODAY
                    </span>
                )}
            </div>

            {/* Meal indicator icons - centered above action buttons */}
            {!prevMonth && !nextMonth && !disabled && (
                <div className="flex items-center justify-center gap-6 mt-1 text-gray-400">
                    <SunIcon className="w-3.5 h-3.5" />
                    <MoonIcon className="w-3.5 h-3.5" />
                </div>
            )}

            {/* Action buttons - centered at bottom */}
            {!prevMonth && !nextMonth && !disabled && (
                <div className="flex gap-2 justify-center mt-auto pt-2">
                    {getButton(lunch, 'lunch')}
                    {getButton(dinner, 'dinner')}
                </div>
            )}
        </div>
    );
};

export default function DashboardPage() {
    const [mounted, setMounted] = useState(false);
    // Use real system time
    const [currentTime, setCurrentTime] = useState(() => new Date());
    const [selectedYear, setSelectedYear] = useState(() => new Date().getFullYear());
    const [selectedMonth, setSelectedMonth] = useState(() => new Date().getMonth());
    const [calendarData, setCalendarData] = useState<DayData[]>([]);

    useEffect(() => {
        setMounted(true);
        console.log('Dashboard mounted');
    }, []);

    // Initialize calendar data
    useEffect(() => {
        setCalendarData(generateCalendarData(selectedYear, selectedMonth, currentTime));
    }, [selectedYear, selectedMonth, currentTime]);

    // Update current time every minute
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTime(new Date());
        }, 60000);
        return () => clearInterval(interval);
    }, []);

    // Calculate KPIs
    const kpi = useMemo(() => calculateKPI(calendarData), [calendarData]);

    const handlePrevMonth = () => {
        if (selectedMonth === 0) {
            setSelectedMonth(11);
            setSelectedYear(prev => prev - 1);
        } else {
            setSelectedMonth(prev => prev - 1);
        }
    };

    const handleNextMonth = () => {
        if (selectedMonth === 11) {
            setSelectedMonth(0);
            setSelectedYear(prev => prev + 1);
        } else {
            setSelectedMonth(prev => prev + 1);
        }
    };

    const handleToggle = (day: number, meal: 'lunch' | 'dinner') => {
        setCalendarData(prev => prev.map(d => {
            if (d.day === day && !d.prevMonth && !d.nextMonth && !d.disabled) {
                const current = meal === 'lunch' ? d.lunch : d.dinner;
                const newState: MealState = current === 'registered' ? 'available' : 'registered';
                return { ...d, [meal]: newState };
            }
            return d;
        }));
    };

    const weekdays = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'Chủ nhật'];

    if (!mounted) {
        return <div className="p-8 text-center text-gray-500">Đang tải dashboard...</div>;
    }

    return (
        <div className="max-w-5xl mx-auto">
            {/* Top Controls */}
            <div className="flex items-center justify-between mb-6">
                <div className="w-[180px]"></div>

                {/* Month Selector */}
                <div className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg bg-white">
                    <button
                        onClick={handlePrevMonth}
                        className="p-1 hover:bg-gray-100 rounded cursor-pointer transition-colors"
                    >
                        <ChevronLeft className="w-5 h-5 text-gray-500" />
                    </button>
                    <div className="text-center px-4 min-w-[120px]">
                        <div className="font-bold text-gray-900">{MONTH_NAMES[selectedMonth]}</div>
                        <div className="text-sm text-gray-500">Năm {selectedYear}</div>
                    </div>
                    <button
                        onClick={handleNextMonth}
                        className="p-1 hover:bg-gray-100 rounded cursor-pointer transition-colors"
                    >
                        <ChevronRight className="w-5 h-5 text-gray-500" />
                    </button>
                </div>

                {/* Quick Register */}
                <div className="flex items-center gap-3 w-[180px] justify-end">
                    <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg bg-white hover:bg-gray-50 cursor-pointer transition-colors">
                        <span className="text-gray-700">Đăng ký nhanh</span>
                        <ChevronDown className="w-4 h-4 text-gray-500" />
                    </button>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex">
                    <div className="w-1.5 bg-emerald-500"></div>
                    <div className="flex-1 p-4 flex items-center justify-between">
                        <div>
                            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                                TỔNG BỮA ĐÃ ĂN
                            </div>
                            <div className="text-4xl font-bold text-emerald-500 mt-1">
                                {formatNumber(kpi.totalEaten)}
                            </div>
                        </div>
                        <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                            <UtensildIcon className="w-5 h-5 text-emerald-600" />
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex">
                    <div className="w-1.5 bg-red-500"></div>
                    <div className="flex-1 p-4 flex items-center justify-between">
                        <div>
                            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                                TỔNG BỮA BỎ ĂN
                            </div>
                            <div className="text-4xl font-bold text-red-500 mt-1">
                                {formatNumber(kpi.totalSkipped)}
                            </div>
                        </div>
                        <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                            <XIcon className="w-5 h-5 text-red-600" />
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex">
                    <div className="w-1.5 bg-blue-500"></div>
                    <div className="flex-1 p-4 flex items-center justify-between">
                        <div>
                            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                                TỔNG TIỀN ĂN
                            </div>
                            <div className="text-4xl font-bold text-blue-500 mt-1">
                                {formatCurrency(kpi.totalCost)}
                            </div>
                        </div>
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <MoneyIcon className="w-5 h-5 text-blue-600" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Calendar */}
            <div>
                <div className="grid grid-cols-7 gap-2 mb-2">
                    {weekdays.map((day) => (
                        <div key={day} className="text-center font-semibold text-gray-700 py-2">
                            {day}
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-7 gap-2">
                    {calendarData.map((data, index) => (
                        <DayCell
                            key={`${selectedYear}-${selectedMonth}-${index}`}
                            data={data}
                            now={currentTime}
                            onToggle={handleToggle}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
