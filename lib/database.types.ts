export type Database = {
  public: {
    Tables: {
      whitelist: {
        Row: { email: string; created_at: string; active: boolean };
        Insert: { email: string; active?: boolean };
        Update: { active?: boolean };
      };
      contact_lists: {
        Row: {
          id: string; user_id: string; name: string; description: string;
          icon: string; color: string; created_at: string;
        };
        Insert: { user_id: string; name: string; description?: string; icon?: string; color?: string };
        Update: { name?: string; description?: string; icon?: string; color?: string };
      };
      contacts: {
        Row: {
          id: string; list_id: string; user_id: string;
          name: string; title: string; company: string;
          location: string; industry: string;
          linkedin_url: string; degree: number;
          mutual_connections: number; status: string;
          priority: string; notes: string; tags: string[];
          path_data: Record<string, unknown>;
          created_at: string; updated_at: string;
        };
        Insert: {
          list_id: string; user_id: string; name: string;
          title?: string; company?: string; location?: string;
          industry?: string; linkedin_url?: string;
          degree?: number; status?: string; priority?: string;
          notes?: string; tags?: string[];
          path_data?: Record<string, unknown>;
        };
        Update: {
          status?: string; notes?: string; tags?: string[];
          path_data?: Record<string, unknown>; priority?: string;
        };
      };
      messages: {
        Row: {
          id: string; contact_id: string; user_id: string;
          step: number; type: string; to_name: string; to_title: string;
          subject: string; body: string; status: string;
          days_after: number; sent_at: string | null;
          created_at: string; updated_at: string;
        };
        Insert: {
          contact_id: string; user_id: string;
          step: number; type: string; to_name: string; to_title: string;
          subject?: string; body?: string; status?: string; days_after?: number;
        };
        Update: {
          subject?: string; body?: string; status?: string; sent_at?: string | null;
        };
      };
    };
  };
};
