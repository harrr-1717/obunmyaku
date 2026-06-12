/** しおり全体（DB・API の完全形。フロントでは id 付き state に使う） */
export type Bookmark = {
  id: string;
  passcode: string;
  title: string;
  startDate: string;
  endDate: string;
  location: string;
  description?: string;
  schedules: Schedule[];
  lists: List[];
};

/** スケジュール1日分（編集画面の cards・表示画面で使う。id は UI 用） */
export type Schedule = {
  id: number;
  date: string;
  items: ScheduleItem[];
};

/** スケジュール内の1行（編集・表示で使う。id は UI 用） */
export type ScheduleItem = {
  id: number;
  icon: string;
  startTime: string;
  endTime?: string;
  title: string;
};

/** 何でもリスト1枚（編集画面の cards・表示画面で使う。id は UI 用） */
export type List = {
  id: number;
  title: string;
  items?: ListItem[];
};

/** リスト内の1行（編集・表示で使う。id は UI 用） */
export type ListItem = {
  id?: number;
  value?: string;
  checked?: boolean;
};

/** 概要ページ用（合言葉・スケジュール・リストを除いたしおり情報） */
export type PublicBookmark = Omit<Bookmark, "passcode" | "schedules" | "lists">;

/** 合言葉入力・参加確認用 */
export type JoinedBookmark = Pick<Bookmark, "id" | "passcode">;

/** API 送信用：スケジュール（POST/PUT 時。UI 用 id は含めない） */
export type ScheduleInput = {
  date: string;
  items: Omit<ScheduleItem, "id">[];
};

/** API 送信用：リスト（POST/PUT 時。UI 用 id は含めない） */
export type ListInput = {
  title: string;
  items?: Omit<ListItem, "id">[];
};
