export interface ClassItem {
  id: string;
  title: string;
  instructor: string;
  location: string;
  ages: string | null;
  participants: {
    min: number | null;
    max: number | null;
  };
  price: string | null;
  description: string;
  image: string;
  session_count: number | null;
  session_length_hours: number | null;
  recurrence: string | null;
  recurring_time?: {
    start: string;
    end: string;
    timezone: string;
  };
  sessions: Array<{
    date: string;
    start: string;
    end: string;
  }>;
  enroll_url?: string;
  contact_email?: string;
  note?: string | null;
}
