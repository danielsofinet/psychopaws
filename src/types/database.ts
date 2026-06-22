export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type WebinarStatus = "draft" | "published";
export type AccessMode = "fixed_date" | "days_after_purchase";
export type OrderStatus = "pending" | "paid" | "refunded";

export interface Database {
  public: {
    Tables: {
      webinars: {
        Row: {
          id: string;
          title: string;
          slug: string;
          subtitle: string | null;
          description: string | null;
          poster_image_url: string | null;
          price_cents: number;
          currency: string;
          bunny_video_id: string | null;
          status: WebinarStatus;
          access_mode: AccessMode;
          access_fixed_expiry: string | null;
          access_days_after_purchase: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          slug: string;
          subtitle?: string | null;
          description?: string | null;
          poster_image_url?: string | null;
          price_cents: number;
          currency?: string;
          bunny_video_id?: string | null;
          status?: WebinarStatus;
          access_mode?: AccessMode;
          access_fixed_expiry?: string | null;
          access_days_after_purchase?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          slug?: string;
          subtitle?: string | null;
          description?: string | null;
          poster_image_url?: string | null;
          price_cents?: number;
          currency?: string;
          bunny_video_id?: string | null;
          status?: WebinarStatus;
          access_mode?: AccessMode;
          access_fixed_expiry?: string | null;
          access_days_after_purchase?: number;
          updated_at?: string;
        };
        Relationships: [];
      };
      orders: {
        Row: {
          id: string;
          user_id: string;
          user_email: string;
          webinar_id: string;
          stripe_session_id: string;
          stripe_payment_intent_id: string | null;
          amount_paid_cents: number;
          status: OrderStatus;
          purchased_at: string;
          access_expires_at: string;
          marketing_opt_in: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          user_email: string;
          webinar_id: string;
          stripe_session_id: string;
          stripe_payment_intent_id?: string | null;
          amount_paid_cents: number;
          status?: OrderStatus;
          purchased_at?: string;
          access_expires_at: string;
          marketing_opt_in?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          user_email?: string;
          webinar_id?: string;
          stripe_session_id?: string;
          stripe_payment_intent_id?: string | null;
          amount_paid_cents?: number;
          status?: OrderStatus;
          purchased_at?: string;
          access_expires_at?: string;
          marketing_opt_in?: boolean;
          created_at?: string;
        };
        Relationships: [];
      };
      admins: {
        Row: {
          user_id: string;
          role: string;
        };
        Insert: {
          user_id: string;
          role?: string;
        };
        Update: {
          user_id?: string;
          role?: string;
        };
        Relationships: [];
      };
      site_content: {
        Row: {
          key: string;
          value: Json;
          updated_at: string;
        };
        Insert: {
          key: string;
          value: Json;
          updated_at?: string;
        };
        Update: {
          key?: string;
          value?: Json;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      is_admin: {
        Args: Record<string, never>;
        Returns: boolean;
      };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}

// Convenience types
export type Webinar = Database["public"]["Tables"]["webinars"]["Row"];
export type Order = Database["public"]["Tables"]["orders"]["Row"];
export type SiteContent = Database["public"]["Tables"]["site_content"]["Row"];
