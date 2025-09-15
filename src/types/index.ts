export type Todo = {
  readonly id: string;
  created_at: string;
  title: string;
  memo: string | null;
  status_id: number;
  todo_status: {
    label: string;
  };
};

// export type Todo = {
//   readonly id: string;
//   created_at: string;
//   title: string;
//   memo: string;
//   status_id: number;
//   todo_status: unknown;
// };
