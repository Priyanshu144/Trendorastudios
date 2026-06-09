export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5";
  };
  public: {
    Tables: {
      admins: {
        Row: {
          created_at: string;
          email: string;
          user_id: string;
        };
        Insert: {
          created_at?: string;
          email: string;
          user_id: string;
        };
        Update: {
          created_at?: string;
          email?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      bookings: {
        Row: {
          brand: string | null;
          budget: string | null;
          created_at: string;
          email: string;
          id: string;
          message: string | null;
          name: string;
          phone: string | null;
          source: string | null;
        };
        Insert: {
          brand?: string | null;
          budget?: string | null;
          created_at?: string;
          email: string;
          id?: string;
          message?: string | null;
          name: string;
          phone?: string | null;
          source?: string | null;
        };
        Update: {
          brand?: string | null;
          budget?: string | null;
          created_at?: string;
          email?: string;
          id?: string;
          message?: string | null;
          name?: string;
          phone?: string | null;
          source?: string | null;
        };
        Relationships: [];
      };
      profiles: {
        Row: {
          avatar_url: string | null;
          created_at: string;
          display_name: string | null;
          phone: string | null;
          preferences: Json;
          updated_at: string;
          user_id: string;
        };
        Insert: {
          avatar_url?: string | null;
          created_at?: string;
          display_name?: string | null;
          phone?: string | null;
          preferences?: Json;
          updated_at?: string;
          user_id: string;
        };
        Update: {
          avatar_url?: string | null;
          created_at?: string;
          display_name?: string | null;
          phone?: string | null;
          preferences?: Json;
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      site_content: {
        Row: {
          key: string;
          updated_at: string;
          updated_by: string | null;
          value: string;
        };
        Insert: {
          key: string;
          updated_at?: string;
          updated_by?: string | null;
          value?: string;
        };
        Update: {
          key?: string;
          updated_at?: string;
          updated_by?: string | null;
          value?: string;
        };
        Relationships: [];
      };
      studio_bookings: {
        Row: {
          created_at: string;
          editing_option: string;
          email: string;
          estimated_total: number | null;
          gear_option: string;
          id: string;
          message: string | null;
          name: string;
          package_name: string | null;
          phone: string | null;
          shoot_type: string;
        };
        Insert: {
          created_at?: string;
          editing_option: string;
          email: string;
          estimated_total?: number | null;
          gear_option: string;
          id?: string;
          message?: string | null;
          name: string;
          package_name?: string | null;
          phone?: string | null;
          shoot_type: string;
        };
        Update: {
          created_at?: string;
          editing_option?: string;
          email?: string;
          estimated_total?: number | null;
          gear_option?: string;
          id?: string;
          message?: string | null;
          name?: string;
          package_name?: string | null;
          phone?: string | null;
          shoot_type?: string;
        };
        Relationships: [];
      };
      team_access: {
        Row: {
          active: boolean;
          admin_allowed: boolean;
          created_at: string;
          designation: string;
          email: string;
          full_name: string;
          id: string;
          instagram: string | null;
          phone: string | null;
          photo_url: string | null;
          sort_order: number;
          updated_at: string;
        };
        Insert: {
          active?: boolean;
          admin_allowed?: boolean;
          created_at?: string;
          designation?: string;
          email: string;
          full_name: string;
          id?: string;
          instagram?: string | null;
          phone?: string | null;
          photo_url?: string | null;
          sort_order?: number;
          updated_at?: string;
        };
        Update: {
          active?: boolean;
          admin_allowed?: boolean;
          created_at?: string;
          designation?: string;
          email?: string;
          full_name?: string;
          id?: string;
          instagram?: string | null;
          phone?: string | null;
          photo_url?: string | null;
          sort_order?: number;
          updated_at?: string;
        };
        Relationships: [];
      };
      team_login_events: {
        Row: {
          access_type: string;
          created_at: string;
          email: string | null;
          failure_reason: string | null;
          id: string;
          success: boolean;
          user_agent: string | null;
          user_id: string | null;
        };
        Insert: {
          access_type: string;
          created_at?: string;
          email?: string | null;
          failure_reason?: string | null;
          id?: string;
          success?: boolean;
          user_agent?: string | null;
          user_id?: string | null;
        };
        Update: {
          access_type?: string;
          created_at?: string;
          email?: string | null;
          failure_reason?: string | null;
          id?: string;
          success?: boolean;
          user_agent?: string | null;
          user_id?: string | null;
        };
        Relationships: [];
      };
      team_members: {
        Row: {
          created_at: string;
          description: string | null;
          email: string | null;
          id: string;
          instagram: string | null;
          name: string;
          phone: string | null;
          photo_url: string | null;
          role: string;
          slug: string;
          sort_order: number;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          description?: string | null;
          email?: string | null;
          id?: string;
          instagram?: string | null;
          name: string;
          phone?: string | null;
          photo_url?: string | null;
          role: string;
          slug: string;
          sort_order?: number;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          description?: string | null;
          email?: string | null;
          id?: string;
          instagram?: string | null;
          name?: string;
          phone?: string | null;
          photo_url?: string | null;
          role?: string;
          slug?: string;
          sort_order?: number;
          updated_at?: string;
        };
        Relationships: [];
      };
      testimonials: {
        Row: {
          author: string;
          created_at: string;
          id: string;
          quote: string;
          role: string | null;
          sort_order: number;
          updated_at: string;
        };
        Insert: {
          author: string;
          created_at?: string;
          id?: string;
          quote: string;
          role?: string | null;
          sort_order?: number;
          updated_at?: string;
        };
        Update: {
          author?: string;
          created_at?: string;
          id?: string;
          quote?: string;
          role?: string | null;
          sort_order?: number;
          updated_at?: string;
        };
        Relationships: [];
      };
      user_roles: {
        Row: {
          created_at: string;
          id: string;
          role: Database["public"]["Enums"]["app_role"];
          user_id: string;
        };
        Insert: {
          created_at?: string;
          id?: string;
          role: Database["public"]["Enums"]["app_role"];
          user_id: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          role?: Database["public"]["Enums"]["app_role"];
          user_id?: string;
        };
        Relationships: [];
      };
      visitors: {
        Row: {
          created_at: string;
          email: string;
          id: string;
          last_seen_at: string;
          name: string;
          phone: string | null;
          source: string;
          visitor_key: string;
        };
        Insert: {
          created_at?: string;
          email: string;
          id?: string;
          last_seen_at?: string;
          name: string;
          phone?: string | null;
          source?: string;
          visitor_key: string;
        };
        Update: {
          created_at?: string;
          email?: string;
          id?: string;
          last_seen_at?: string;
          name?: string;
          phone?: string | null;
          source?: string;
          visitor_key?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      team_public_profiles: {
        Row: {
          description: string | null;
          id: string;
          instagram: string | null;
          name: string;
          photo_url: string | null;
          role: string;
          slug: string;
          sort_order: number;
        };
        Relationships: [];
      };
    };
    Functions: {
      verify_team_contact_login: {
        Args: { _contact: string; _email: string };
        Returns: boolean;
      };
    };
    Enums: {
      app_role: "admin" | "team" | "visitor";
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "team", "visitor"],
    },
  },
} as const;
