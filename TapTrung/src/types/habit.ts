// Chuỗi ngày chuẩn theo múi giờ địa phương, định dạng 'YYYY-MM-DD' (QT01)
export type DateKey = string;

export type CategoryCode = 'health' | 'study' | 'work' | 'mindfulness' | 'other';

// Bảng 1: categories
export interface Category {
    id: string;
    code: CategoryCode;
    name: string;
    icon: string;
    color: string;
    sortOrder: number;
}

// Bảng 2: habits (KHÔNG lưu cứng currentStreak - tính động từ HabitCompletion theo QT02)
export interface Habit {
    id: string;
    categoryId: string;
    title: string;
    description: string;
    color: string;
    icon: string;
    targetDaysPerWeek: number; // 1..7
    reminderEnabled: boolean;
    reminderTime: string | null; // 'HH:mm'
    createdDateKey: DateKey;
    createdAt: string;
    updatedAt: string;
    isArchived: boolean;
}

// Bảng 3: habit_completions (UNIQUE(habitId, dateKey))
export interface HabitCompletion {
    id: string;
    habitId: string;
    dateKey: DateKey;
    completedAt: string;
    isBackfilled: boolean; // true nếu đánh dấu bù cho ngày hôm qua (QT03)
    note: string;
}

// Bảng 4: app_settings
export interface AppSetting {
    key: string;
    value: string;
    updatedAt: string;
}

// Kết quả kiểm tra quy tắc đánh dấu ngày (QT03 & QT04)
export interface CheckInValidationResult {
    allowed: boolean;
    isBackfill?: boolean;
    message?: string;
}