export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      admin_flags: {
        Row: {
          category: string
          created_at: string
          details: NonNullable<Json>
          id: string
          related_id: string | null
          related_type: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          rule_key: string
          rule_label: string
          severity: string
          status: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          related_id?: string | null
          related_type?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          rule_key: string
          rule_label: string
          severity?: string
          status?: string
          user_id?: string | null
        }
        Update: {
          category?: string
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          related_id?: string | null
          related_type?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          rule_key?: string
          rule_label?: string
          severity?: string
          status?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_flags_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "player_public_usernames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_flags_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_user_notes: {
        Row: {
          author_id: string | null
          created_at: string
          id: string
          note: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          created_at?: string
          id?: string
          note: string
          updated_at?: string
          user_id: string
        }
        Update: {
          author_id?: string | null
          created_at?: string
          id?: string
          note?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      advertisement_views: {
        Row: {
          advertisement_id: string
          id: string
          user_id: string
          viewed_at: string
        }
        ComputedFields: never
        Insert: {
          advertisement_id: string
          id?: string
          user_id: string
          viewed_at: string
        }
        Update: {
          advertisement_id?: string
          id?: string
          user_id?: string
          viewed_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "advertisement_views_advertisement_id_fkey"
            columns: ["advertisement_id"]
            isOneToOne: false
            referencedRelation: "advertisements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "advertisement_views_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "player_public_usernames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "advertisement_views_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      advertisements: {
        Row: {
          created_at: string
          description: string | null
          display_order: number
          display_style: string
          id: string
          image_fit: string
          image_position: string
          image_url: string | null
          is_active: boolean
          link_url: string | null
          placement: string
          show_once: boolean
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          display_order?: number
          display_style?: string
          id?: string
          image_fit?: string
          image_position?: string
          image_url?: string | null
          is_active?: boolean
          link_url?: string | null
          placement?: string
          show_once?: boolean
          title: string
        }
        Update: {
          created_at?: string
          description?: string | null
          display_order?: number
          display_style?: string
          id?: string
          image_fit?: string
          image_position?: string
          image_url?: string | null
          is_active?: boolean
          link_url?: string | null
          placement?: string
          show_once?: boolean
          title?: string
        }
        Relationships: []
      }
      analytics_events: {
        Row: {
          created_at: string
          event_type: string
          id: number
          meta: Json | null
          path: string | null
          referrer: string | null
          session_id: string
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_type: string
          id?: never
          meta?: Json | null
          path?: string | null
          referrer?: string | null
          session_id: string
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          event_type?: string
          id?: never
          meta?: Json | null
          path?: string | null
          referrer?: string | null
          session_id?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      announcements: {
        Row: {
          body: string | null
          created_at: string
          id: string
          image_url: string | null
          is_active: boolean
          title: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          id?: string
          image_url?: string | null
          is_active?: boolean
          title: string
        }
        Update: {
          body?: string | null
          created_at?: string
          id?: string
          image_url?: string | null
          is_active?: boolean
          title?: string
        }
        Relationships: []
      }
      app_release_control: {
        Row: {
          download_url: string
          enabled: boolean
          force_update: boolean
          id: number
          latest_build: number
          latest_version: string
          minimum_supported_build: number
          updated_at: string
          whats_new: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          download_url?: string
          enabled?: boolean
          force_update?: boolean
          id?: number
          latest_build?: number
          latest_version?: string
          minimum_supported_build?: number
          updated_at?: string
          whats_new?: NonNullable<Json>
        }
        Update: {
          download_url?: string
          enabled?: boolean
          force_update?: boolean
          id?: number
          latest_build?: number
          latest_version?: string
          minimum_supported_build?: number
          updated_at?: string
          whats_new?: NonNullable<Json>
        }
        Relationships: []
      }
      app_settings: {
        Row: {
          about_us: string | null
          admin_hero_fit: string | null
          admin_hero_position: string | null
          admin_hero_url: string | null
          allow_rebet: boolean
          auth_hero_image_url: string | null
          bg_music_url: string | null
          challenge_reward_multiplier: number
          championship_booking_seconds: number
          championship_stage_gap_seconds: number
          championship_stage_live_seconds: number
          chat_in_app_enabled: boolean
          chat_notification_rooms: string[]
          chat_notifications_enabled: boolean
          chat_push_enabled: boolean
          closed_image: string | null
          closed_message: string
          closed_mode: boolean
          coinflip_enabled: boolean | null
          coinflip_max: number | null
          coinflip_min: number | null
          coinflip_payout: number | null
          contact_discord: string | null
          contact_email: string | null
          contact_phone: string | null
          contact_whatsapp: string | null
          daily_login_base_reward: number
          daily_login_bonus_per_day: number
          daily_login_enabled: boolean
          daily_login_max_streak: number
          discord_support_url: string | null
          emblem_auto_approve: boolean
          featured_bg_fit: string | null
          featured_bg_position: string | null
          featured_bg_url: string | null
          force_reload_at: string | null
          friends_enabled: boolean
          futures_max_payout: number
          futures_max_selections: number
          futures_min_stake: number
          futures_section_title: string
          gift_daily_limit: number
          gift_enabled: boolean
          gift_fee_pct: number
          gift_max_per_tx: number
          gift_min_amount: number
          hall_of_fame_reset_at: string | null
          hero_bg_fit: string
          hero_bg_position: string
          hero_bg_url: string | null
          hero_subtitle: string | null
          hero_tagline: string | null
          hero_title: string | null
          hot_bets_reset_at: string | null
          id: number
          leaderboard_gangs_reset_at: string | null
          leaderboard_header_url: string | null
          leaderboard_shooters_reset_at: string | null
          league_arena_fit: string | null
          league_arena_position: string | null
          league_arena_url: string | null
          lottery_enabled: boolean
          lottery_intro: string | null
          lottery_max_stake: number
          lottery_min_stake: number
          maintenance_image: string | null
          maintenance_message: string | null
          maintenance_mode: boolean
          matches_arena_image_fit: string
          matches_arena_image_position: string
          matches_arena_image_url: string | null
          max_payout: number
          max_selections_per_ticket: number
          min_selections_per_ticket: number
          min_stake: number
          min_withdrawal: number
          nav_bg_fit: string | null
          nav_bg_position: string | null
          nav_bg_url: string | null
          platform_description: string | null
          platform_logo_auth_url: string | null
          platform_logo_corner_url: string | null
          platform_logo_url: string | null
          platform_logo_voucher_url: string | null
          platform_name: string | null
          platform_og_image_url: string | null
          platform_tagline: string | null
          polls_enabled: boolean | null
          popup_ad_active: boolean
          popup_ad_image: string | null
          popup_ad_link: string | null
          popup_ad_size: string
          popup_ad_text: string | null
          referral_bonus_referee: number
          referral_bonus_referrer: number
          require_login: boolean
          roulette_color_payout: number | null
          roulette_enabled: boolean | null
          roulette_green_payout: number | null
          roulette_max: number | null
          roulette_min: number | null
          roulette_number_payout: number | null
          roulette_parity_payout: number | null
          scratch_enabled: boolean | null
          scratch_price: number | null
          shop_enabled: boolean | null
          signups_disabled_message: string | null
          signups_enabled: boolean
          site_bg_fit: string | null
          site_bg_position: string | null
          site_bg_url: string | null
          site_logo_url: string | null
          site_name: string | null
          spin_cooldown_hours: number
          spin_enabled: boolean
          spin_max_reward: number
          spin_min_reward: number
          tasks_bg_fit: string | null
          tasks_bg_position: string | null
          tasks_bg_url: string | null
          terms_content: string | null
          ticker_enabled: boolean | null
          ticker_speed: number | null
          ticker_text: string | null
          trivia_enabled: boolean | null
          tutorials_enabled: boolean
          tutorials_for_new_signins: boolean
          tutorials_for_new_users: boolean
          tutorials_for_visitors: boolean
          updated_at: string
          vapid_public_key: string | null
          vip_enabled: boolean
          vip_token_multipliers: NonNullable<Json>
          virtual_animation_seconds: number
          virtual_championship_auto_restart: boolean
          virtual_championship_enabled: boolean
          virtual_championship_football_enabled: boolean
          virtual_concurrent_rounds: number
          virtual_cycle_last_tick: string | null
          virtual_cycle_running: boolean
          virtual_football_instant_enabled: boolean
          virtual_lock_window_seconds: number
          virtual_matches_per_round: number
          virtual_max_payout: number | null
          virtual_max_score: number
          virtual_max_selections: number
          virtual_max_stake: number
          virtual_min_selections: number
          virtual_min_stake: number
          virtual_payout_multiplier: number
          virtual_round_duration_seconds: number
          virtual_win_bonus_tokens: number
          virtual_xp_per_win: number
          wheel_enabled: boolean | null
          wheel_max: number | null
          wheel_min: number | null
          why_trust_us: string | null
          xp_per_bet: number
          xp_per_login: number
          xp_per_referral: number
          xp_per_win: number
        }
        ComputedFields: never
        Insert: {
          about_us?: string | null
          admin_hero_fit?: string | null
          admin_hero_position?: string | null
          admin_hero_url?: string | null
          allow_rebet?: boolean
          auth_hero_image_url?: string | null
          bg_music_url?: string | null
          challenge_reward_multiplier?: number
          championship_booking_seconds?: number
          championship_stage_gap_seconds?: number
          championship_stage_live_seconds?: number
          chat_in_app_enabled?: boolean
          chat_notification_rooms?: string[]
          chat_notifications_enabled?: boolean
          chat_push_enabled?: boolean
          closed_image?: string | null
          closed_message?: string
          closed_mode?: boolean
          coinflip_enabled?: boolean | null
          coinflip_max?: number | null
          coinflip_min?: number | null
          coinflip_payout?: number | null
          contact_discord?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          contact_whatsapp?: string | null
          daily_login_base_reward?: number
          daily_login_bonus_per_day?: number
          daily_login_enabled?: boolean
          daily_login_max_streak?: number
          discord_support_url?: string | null
          emblem_auto_approve?: boolean
          featured_bg_fit?: string | null
          featured_bg_position?: string | null
          featured_bg_url?: string | null
          force_reload_at?: string | null
          friends_enabled?: boolean
          futures_max_payout?: number
          futures_max_selections?: number
          futures_min_stake?: number
          futures_section_title?: string
          gift_daily_limit?: number
          gift_enabled?: boolean
          gift_fee_pct?: number
          gift_max_per_tx?: number
          gift_min_amount?: number
          hall_of_fame_reset_at?: string | null
          hero_bg_fit?: string
          hero_bg_position?: string
          hero_bg_url?: string | null
          hero_subtitle?: string | null
          hero_tagline?: string | null
          hero_title?: string | null
          hot_bets_reset_at?: string | null
          id?: number
          leaderboard_gangs_reset_at?: string | null
          leaderboard_header_url?: string | null
          leaderboard_shooters_reset_at?: string | null
          league_arena_fit?: string | null
          league_arena_position?: string | null
          league_arena_url?: string | null
          lottery_enabled?: boolean
          lottery_intro?: string | null
          lottery_max_stake?: number
          lottery_min_stake?: number
          maintenance_image?: string | null
          maintenance_message?: string | null
          maintenance_mode?: boolean
          matches_arena_image_fit?: string
          matches_arena_image_position?: string
          matches_arena_image_url?: string | null
          max_payout?: number
          max_selections_per_ticket?: number
          min_selections_per_ticket?: number
          min_stake?: number
          min_withdrawal?: number
          nav_bg_fit?: string | null
          nav_bg_position?: string | null
          nav_bg_url?: string | null
          platform_description?: string | null
          platform_logo_auth_url?: string | null
          platform_logo_corner_url?: string | null
          platform_logo_url?: string | null
          platform_logo_voucher_url?: string | null
          platform_name?: string | null
          platform_og_image_url?: string | null
          platform_tagline?: string | null
          polls_enabled?: boolean | null
          popup_ad_active?: boolean
          popup_ad_image?: string | null
          popup_ad_link?: string | null
          popup_ad_size?: string
          popup_ad_text?: string | null
          referral_bonus_referee?: number
          referral_bonus_referrer?: number
          require_login?: boolean
          roulette_color_payout?: number | null
          roulette_enabled?: boolean | null
          roulette_green_payout?: number | null
          roulette_max?: number | null
          roulette_min?: number | null
          roulette_number_payout?: number | null
          roulette_parity_payout?: number | null
          scratch_enabled?: boolean | null
          scratch_price?: number | null
          shop_enabled?: boolean | null
          signups_disabled_message?: string | null
          signups_enabled?: boolean
          site_bg_fit?: string | null
          site_bg_position?: string | null
          site_bg_url?: string | null
          site_logo_url?: string | null
          site_name?: string | null
          spin_cooldown_hours?: number
          spin_enabled?: boolean
          spin_max_reward?: number
          spin_min_reward?: number
          tasks_bg_fit?: string | null
          tasks_bg_position?: string | null
          tasks_bg_url?: string | null
          terms_content?: string | null
          ticker_enabled?: boolean | null
          ticker_speed?: number | null
          ticker_text?: string | null
          trivia_enabled?: boolean | null
          tutorials_enabled?: boolean
          tutorials_for_new_signins?: boolean
          tutorials_for_new_users?: boolean
          tutorials_for_visitors?: boolean
          updated_at?: string
          vapid_public_key?: string | null
          vip_enabled?: boolean
          vip_token_multipliers?: NonNullable<Json>
          virtual_animation_seconds?: number
          virtual_championship_auto_restart?: boolean
          virtual_championship_enabled?: boolean
          virtual_championship_football_enabled?: boolean
          virtual_concurrent_rounds?: number
          virtual_cycle_last_tick?: string | null
          virtual_cycle_running?: boolean
          virtual_football_instant_enabled?: boolean
          virtual_lock_window_seconds?: number
          virtual_matches_per_round?: number
          virtual_max_payout?: number | null
          virtual_max_score?: number
          virtual_max_selections?: number
          virtual_max_stake?: number
          virtual_min_selections?: number
          virtual_min_stake?: number
          virtual_payout_multiplier?: number
          virtual_round_duration_seconds?: number
          virtual_win_bonus_tokens?: number
          virtual_xp_per_win?: number
          wheel_enabled?: boolean | null
          wheel_max?: number | null
          wheel_min?: number | null
          why_trust_us?: string | null
          xp_per_bet?: number
          xp_per_login?: number
          xp_per_referral?: number
          xp_per_win?: number
        }
        Update: {
          about_us?: string | null
          admin_hero_fit?: string | null
          admin_hero_position?: string | null
          admin_hero_url?: string | null
          allow_rebet?: boolean
          auth_hero_image_url?: string | null
          bg_music_url?: string | null
          challenge_reward_multiplier?: number
          championship_booking_seconds?: number
          championship_stage_gap_seconds?: number
          championship_stage_live_seconds?: number
          chat_in_app_enabled?: boolean
          chat_notification_rooms?: string[]
          chat_notifications_enabled?: boolean
          chat_push_enabled?: boolean
          closed_image?: string | null
          closed_message?: string
          closed_mode?: boolean
          coinflip_enabled?: boolean | null
          coinflip_max?: number | null
          coinflip_min?: number | null
          coinflip_payout?: number | null
          contact_discord?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          contact_whatsapp?: string | null
          daily_login_base_reward?: number
          daily_login_bonus_per_day?: number
          daily_login_enabled?: boolean
          daily_login_max_streak?: number
          discord_support_url?: string | null
          emblem_auto_approve?: boolean
          featured_bg_fit?: string | null
          featured_bg_position?: string | null
          featured_bg_url?: string | null
          force_reload_at?: string | null
          friends_enabled?: boolean
          futures_max_payout?: number
          futures_max_selections?: number
          futures_min_stake?: number
          futures_section_title?: string
          gift_daily_limit?: number
          gift_enabled?: boolean
          gift_fee_pct?: number
          gift_max_per_tx?: number
          gift_min_amount?: number
          hall_of_fame_reset_at?: string | null
          hero_bg_fit?: string
          hero_bg_position?: string
          hero_bg_url?: string | null
          hero_subtitle?: string | null
          hero_tagline?: string | null
          hero_title?: string | null
          hot_bets_reset_at?: string | null
          id?: number
          leaderboard_gangs_reset_at?: string | null
          leaderboard_header_url?: string | null
          leaderboard_shooters_reset_at?: string | null
          league_arena_fit?: string | null
          league_arena_position?: string | null
          league_arena_url?: string | null
          lottery_enabled?: boolean
          lottery_intro?: string | null
          lottery_max_stake?: number
          lottery_min_stake?: number
          maintenance_image?: string | null
          maintenance_message?: string | null
          maintenance_mode?: boolean
          matches_arena_image_fit?: string
          matches_arena_image_position?: string
          matches_arena_image_url?: string | null
          max_payout?: number
          max_selections_per_ticket?: number
          min_selections_per_ticket?: number
          min_stake?: number
          min_withdrawal?: number
          nav_bg_fit?: string | null
          nav_bg_position?: string | null
          nav_bg_url?: string | null
          platform_description?: string | null
          platform_logo_auth_url?: string | null
          platform_logo_corner_url?: string | null
          platform_logo_url?: string | null
          platform_logo_voucher_url?: string | null
          platform_name?: string | null
          platform_og_image_url?: string | null
          platform_tagline?: string | null
          polls_enabled?: boolean | null
          popup_ad_active?: boolean
          popup_ad_image?: string | null
          popup_ad_link?: string | null
          popup_ad_size?: string
          popup_ad_text?: string | null
          referral_bonus_referee?: number
          referral_bonus_referrer?: number
          require_login?: boolean
          roulette_color_payout?: number | null
          roulette_enabled?: boolean | null
          roulette_green_payout?: number | null
          roulette_max?: number | null
          roulette_min?: number | null
          roulette_number_payout?: number | null
          roulette_parity_payout?: number | null
          scratch_enabled?: boolean | null
          scratch_price?: number | null
          shop_enabled?: boolean | null
          signups_disabled_message?: string | null
          signups_enabled?: boolean
          site_bg_fit?: string | null
          site_bg_position?: string | null
          site_bg_url?: string | null
          site_logo_url?: string | null
          site_name?: string | null
          spin_cooldown_hours?: number
          spin_enabled?: boolean
          spin_max_reward?: number
          spin_min_reward?: number
          tasks_bg_fit?: string | null
          tasks_bg_position?: string | null
          tasks_bg_url?: string | null
          terms_content?: string | null
          ticker_enabled?: boolean | null
          ticker_speed?: number | null
          ticker_text?: string | null
          trivia_enabled?: boolean | null
          tutorials_enabled?: boolean
          tutorials_for_new_signins?: boolean
          tutorials_for_new_users?: boolean
          tutorials_for_visitors?: boolean
          updated_at?: string
          vapid_public_key?: string | null
          vip_enabled?: boolean
          vip_token_multipliers?: NonNullable<Json>
          virtual_animation_seconds?: number
          virtual_championship_auto_restart?: boolean
          virtual_championship_enabled?: boolean
          virtual_championship_football_enabled?: boolean
          virtual_concurrent_rounds?: number
          virtual_cycle_last_tick?: string | null
          virtual_cycle_running?: boolean
          virtual_football_instant_enabled?: boolean
          virtual_lock_window_seconds?: number
          virtual_matches_per_round?: number
          virtual_max_payout?: number | null
          virtual_max_score?: number
          virtual_max_selections?: number
          virtual_max_stake?: number
          virtual_min_selections?: number
          virtual_min_stake?: number
          virtual_payout_multiplier?: number
          virtual_round_duration_seconds?: number
          virtual_win_bonus_tokens?: number
          virtual_xp_per_win?: number
          wheel_enabled?: boolean | null
          wheel_max?: number | null
          wheel_min?: number | null
          why_trust_us?: string | null
          xp_per_bet?: number
          xp_per_login?: number
          xp_per_referral?: number
          xp_per_win?: number
        }
        Relationships: []
      }
      app_settings_private: {
        Row: {
          admin_ai_enabled: boolean
          admin_ai_model: string
          broadcast_endpoint_url: string | null
          exposure_warn_pct: number
          house_low_balance: number
          id: number
          push_endpoint_url: string | null
          push_webhook_secret: string | null
          updated_at: string
          vapid_subject: string | null
        }
        ComputedFields: never
        Insert: {
          admin_ai_enabled?: boolean
          admin_ai_model?: string
          broadcast_endpoint_url?: string | null
          exposure_warn_pct?: number
          house_low_balance?: number
          id?: number
          push_endpoint_url?: string | null
          push_webhook_secret?: string | null
          updated_at?: string
          vapid_subject?: string | null
        }
        Update: {
          admin_ai_enabled?: boolean
          admin_ai_model?: string
          broadcast_endpoint_url?: string | null
          exposure_warn_pct?: number
          house_low_balance?: number
          id?: number
          push_endpoint_url?: string | null
          push_webhook_secret?: string | null
          updated_at?: string
          vapid_subject?: string | null
        }
        Relationships: []
      }
      audit_logs: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          id: string
          metadata: Json | null
          target_id: string | null
          target_type: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          id?: string
          metadata?: Json | null
          target_id?: string | null
          target_type?: string | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          id?: string
          metadata?: Json | null
          target_id?: string | null
          target_type?: string | null
        }
        Relationships: []
      }
      ban_appeals: {
        Row: {
          admin_response: string | null
          created_at: string
          id: string
          message: string
          reviewed_at: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_response?: string | null
          created_at?: string
          id?: string
          message: string
          reviewed_at?: string | null
          status?: string
          user_id: string
        }
        Update: {
          admin_response?: string | null
          created_at?: string
          id?: string
          message?: string
          reviewed_at?: string | null
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ban_appeals_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "player_public_usernames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ban_appeals_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      beneficiaries: {
        Row: {
          beneficiary_special_id: string
          created_at: string
          id: string
          label: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          beneficiary_special_id: string
          created_at?: string
          id?: string
          label: string
          user_id: string
        }
        Update: {
          beneficiary_special_id?: string
          created_at?: string
          id?: string
          label?: string
          user_id?: string
        }
        Relationships: []
      }
      bet_selections: {
        Row: {
          bet_id: string
          created_at: string
          id: string
          locked_odds: number
          market_id: string | null
          match_id: string | null
          odd_id: string | null
          result: string | null
          selection_label: string
        }
        ComputedFields: never
        Insert: {
          bet_id: string
          created_at?: string
          id?: string
          locked_odds: number
          market_id?: string | null
          match_id?: string | null
          odd_id?: string | null
          result?: string | null
          selection_label: string
        }
        Update: {
          bet_id?: string
          created_at?: string
          id?: string
          locked_odds?: number
          market_id?: string | null
          match_id?: string | null
          odd_id?: string | null
          result?: string | null
          selection_label?: string
        }
        Relationships: [
          {
            foreignKeyName: "bet_selections_bet_id_fkey"
            columns: ["bet_id"]
            isOneToOne: false
            referencedRelation: "bets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bet_selections_market_id_fkey"
            columns: ["market_id"]
            isOneToOne: false
            referencedRelation: "markets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bet_selections_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: false
            referencedRelation: "matches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bet_selections_odd_id_fkey"
            columns: ["odd_id"]
            isOneToOne: false
            referencedRelation: "odds"
            referencedColumns: ["id"]
          },
        ]
      }
      bets: {
        Row: {
          booking_code: string
          cashed_out_at: string | null
          cashout_amount: number | null
          championship_bet_id: string | null
          created_at: string
          id: string
          is_virtual: boolean
          kind: string
          meta: Json | null
          potential_payout: number
          settled_at: string | null
          stake: number
          status: Database["public"]["Enums"]["bet_status"]
          total_odds: number
          tracking_id: string
          user_id: string
          virtual_round_id: string | null
        }
        ComputedFields: never
        Insert: {
          booking_code?: string
          cashed_out_at?: string | null
          cashout_amount?: number | null
          championship_bet_id?: string | null
          created_at?: string
          id?: string
          is_virtual?: boolean
          kind?: string
          meta?: Json | null
          potential_payout: number
          settled_at?: string | null
          stake: number
          status: Database["public"]["Enums"]["bet_status"]
          total_odds: number
          tracking_id?: string
          user_id: string
          virtual_round_id?: string | null
        }
        Update: {
          booking_code?: string
          cashed_out_at?: string | null
          cashout_amount?: number | null
          championship_bet_id?: string | null
          created_at?: string
          id?: string
          is_virtual?: boolean
          kind?: string
          meta?: Json | null
          potential_payout?: number
          settled_at?: string | null
          stake?: number
          status?: Database["public"]["Enums"]["bet_status"]
          total_odds?: number
          tracking_id?: string
          user_id?: string
          virtual_round_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bets_championship_bet_id_fkey"
            columns: ["championship_bet_id"]
            isOneToOne: false
            referencedRelation: "championship_bets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bets_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "player_public_usernames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bets_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bets_virtual_round_id_fkey"
            columns: ["virtual_round_id"]
            isOneToOne: false
            referencedRelation: "user_virtual_rounds"
            referencedColumns: ["id"]
          },
        ]
      }
      big_wins: {
        Row: {
          amount: number
          created_at: string
          id: string
          source: string
          source_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          id?: string
          source: string
          source_id?: string | null
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          source?: string
          source_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "big_wins_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "player_public_usernames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "big_wins_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      broadcasts: {
        Row: {
          body: string | null
          created_at: string
          created_by: string | null
          id: string
          link: string | null
          segment: string
          sent_count: number
          title: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          link?: string | null
          segment?: string
          sent_count?: number
          title: string
        }
        Update: {
          body?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          link?: string | null
          segment?: string
          sent_count?: number
          title?: string
        }
        Relationships: []
      }
      casino_plays: {
        Row: {
          created_at: string
          detail: Json | null
          game: string
          id: string
          outcome: string | null
          payout: number
          stake: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detail?: Json | null
          game: string
          id?: string
          outcome?: string | null
          payout?: number
          stake?: number
          user_id: string
        }
        Update: {
          created_at?: string
          detail?: Json | null
          game?: string
          id?: string
          outcome?: string | null
          payout?: number
          stake?: number
          user_id?: string
        }
        Relationships: []
      }
      categories: {
        Row: {
          created_at: string
          icon: string | null
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          icon?: string | null
          id?: string
          name: string
        }
        Update: {
          created_at?: string
          icon?: string | null
          id?: string
          name?: string
        }
        Relationships: []
      }
      challenges: {
        Row: {
          action_key: string
          created_at: string
          created_by: string | null
          description: string | null
          ends_at: string | null
          id: string
          is_active: boolean
          kind: string
          reward_tokens: number
          starts_at: string | null
          target_count: number
          title: string
        }
        ComputedFields: never
        Insert: {
          action_key?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          ends_at?: string | null
          id?: string
          is_active?: boolean
          kind: string
          reward_tokens?: number
          starts_at?: string | null
          target_count?: number
          title: string
        }
        Update: {
          action_key?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          ends_at?: string | null
          id?: string
          is_active?: boolean
          kind?: string
          reward_tokens?: number
          starts_at?: string | null
          target_count?: number
          title?: string
        }
        Relationships: []
      }
      championship_bets: {
        Row: {
          created_at: string
          id: string
          kind: string
          odds: number
          payout: number
          settled_at: string | null
          stage: string | null
          stake: number
          status: string
          team_id: string | null
          tournament_id: string
          tournament_match_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          kind: string
          odds: number
          payout?: number
          settled_at?: string | null
          stage?: string | null
          stake: number
          status?: string
          team_id?: string | null
          tournament_id: string
          tournament_match_id?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          kind?: string
          odds?: number
          payout?: number
          settled_at?: string | null
          stage?: string | null
          stake?: number
          status?: string
          team_id?: string | null
          tournament_id?: string
          tournament_match_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "championship_bets_tournament_id_fkey"
            columns: ["tournament_id"]
            isOneToOne: false
            referencedRelation: "tournaments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "championship_bets_tournament_match_id_fkey"
            columns: ["tournament_match_id"]
            isOneToOne: false
            referencedRelation: "tournament_matches"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_assets: {
        Row: {
          category: string | null
          created_at: string
          id: string
          is_active: boolean
          kind: string
          name: string
          sort_order: number
          url: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          kind?: string
          name: string
          sort_order?: number
          url: string
        }
        Update: {
          category?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          kind?: string
          name?: string
          sort_order?: number
          url?: string
        }
        Relationships: []
      }
      chat_message_flags: {
        Row: {
          created_at: string
          details: string | null
          id: string
          message_id: string
          reason: string
          reporter_id: string
          resolution: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          details?: string | null
          id?: string
          message_id: string
          reason: string
          reporter_id: string
          resolution?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
        }
        Update: {
          created_at?: string
          details?: string | null
          id?: string
          message_id?: string
          reason?: string
          reporter_id?: string
          resolution?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_message_flags_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "chat_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_message_reactions: {
        Row: {
          created_at: string
          emoji: string
          id: string
          message_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          emoji: string
          id?: string
          message_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          emoji?: string
          id?: string
          message_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_message_reactions_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "chat_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_messages: {
        Row: {
          attachments: NonNullable<Json>
          content: string | null
          created_at: string
          deleted_at: string | null
          deleted_by: string | null
          edited_at: string | null
          id: string
          image_url: string | null
          is_pinned: boolean
          kind: string
          meta: NonNullable<Json>
          pinned_at: string | null
          pinned_by: string | null
          reply_to_id: string | null
          room: Database["public"]["Enums"]["chat_room"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attachments?: NonNullable<Json>
          content?: string | null
          created_at?: string
          deleted_at?: string | null
          deleted_by?: string | null
          edited_at?: string | null
          id?: string
          image_url?: string | null
          is_pinned?: boolean
          kind?: string
          meta?: NonNullable<Json>
          pinned_at?: string | null
          pinned_by?: string | null
          reply_to_id?: string | null
          room: Database["public"]["Enums"]["chat_room"]
          user_id: string
        }
        Update: {
          attachments?: NonNullable<Json>
          content?: string | null
          created_at?: string
          deleted_at?: string | null
          deleted_by?: string | null
          edited_at?: string | null
          id?: string
          image_url?: string | null
          is_pinned?: boolean
          kind?: string
          meta?: NonNullable<Json>
          pinned_at?: string | null
          pinned_by?: string | null
          reply_to_id?: string | null
          room?: Database["public"]["Enums"]["chat_room"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_messages_reply_to_id_fkey"
            columns: ["reply_to_id"]
            isOneToOne: false
            referencedRelation: "chat_messages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chat_messages_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "player_public_usernames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chat_messages_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          banner_url: string | null
          created_at: string
          created_by: string | null
          description: string | null
          ends_at: string | null
          id: string
          is_active: boolean
          starts_at: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          banner_url?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          ends_at?: string | null
          id?: string
          is_active?: boolean
          starts_at?: string | null
          title: string
        }
        Update: {
          banner_url?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          ends_at?: string | null
          id?: string
          is_active?: boolean
          starts_at?: string | null
          title?: string
        }
        Relationships: []
      }
      faqs: {
        Row: {
          answer: string
          category: string | null
          created_at: string
          id: string
          is_active: boolean
          question: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          answer: string
          category?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          question: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          answer?: string
          category?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          question?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      feedback: {
        Row: {
          admin_reply: string | null
          category: string
          created_at: string
          id: string
          message: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_reply?: string | null
          category?: string
          created_at?: string
          id?: string
          message: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          admin_reply?: string | null
          category?: string
          created_at?: string
          id?: string
          message?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      flag_rules: {
        Row: {
          category: string
          created_at: string
          created_by: string | null
          enabled: boolean
          id: string
          is_builtin: boolean
          metric: string
          name: string
          operator: string
          rule_key: string
          updated_at: string
          value: number
          window_minutes: number | null
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          created_by?: string | null
          enabled?: boolean
          id?: string
          is_builtin?: boolean
          metric: string
          name: string
          operator?: string
          rule_key: string
          updated_at?: string
          value: number
          window_minutes?: number | null
        }
        Update: {
          category?: string
          created_at?: string
          created_by?: string | null
          enabled?: boolean
          id?: string
          is_builtin?: boolean
          metric?: string
          name?: string
          operator?: string
          rule_key?: string
          updated_at?: string
          value?: number
          window_minutes?: number | null
        }
        Relationships: []
      }
      floating_widgets: {
        Row: {
          created_at: string
          destination_type: string
          destination_value: string
          icon_name: string | null
          id: string
          image_url: string | null
          is_active: boolean
          name: string
          position: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          destination_type?: string
          destination_value?: string
          icon_name?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          name: string
          position?: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          destination_type?: string
          destination_value?: string
          icon_name?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          name?: string
          position?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      friends: {
        Row: {
          created_at: string
          followee_id: string
          follower_id: string
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          followee_id: string
          follower_id: string
          id?: string
        }
        Update: {
          created_at?: string
          followee_id?: string
          follower_id?: string
          id?: string
        }
        Relationships: []
      }
      gang_emblems: {
        Row: {
          created_at: string
          id: string
          image_url: string
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          image_url: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          image_url?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      gifts: {
        Row: {
          amount: number
          created_at: string
          fee: number
          id: string
          recipient_id: string
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          fee?: number
          id?: string
          recipient_id: string
          sender_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          fee?: number
          id?: string
          recipient_id?: string
          sender_id?: string
        }
        Relationships: []
      }
      highlight_reactions: {
        Row: {
          created_at: string
          highlight_id: string
          id: string
          reaction: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          highlight_id: string
          id?: string
          reaction: string
          user_id: string
        }
        Update: {
          created_at?: string
          highlight_id?: string
          id?: string
          reaction?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "highlight_reactions_highlight_id_fkey"
            columns: ["highlight_id"]
            isOneToOne: false
            referencedRelation: "highlights"
            referencedColumns: ["id"]
          },
        ]
      }
      highlights: {
        Row: {
          created_at: string
          dislikes: number
          id: string
          is_active: boolean
          likes: number
          media_type: string
          media_url: string
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dislikes?: number
          id?: string
          is_active?: boolean
          likes?: number
          media_type?: string
          media_url: string
          title: string
        }
        Update: {
          created_at?: string
          dislikes?: number
          id?: string
          is_active?: boolean
          likes?: number
          media_type?: string
          media_url?: string
          title?: string
        }
        Relationships: []
      }
      home_banners: {
        Row: {
          created_at: string
          created_by: string | null
          cta_label: string
          id: string
          image_fit: string
          image_position: string
          image_url: string
          is_active: boolean
          link_url: string
          placement: string
          sort_order: number
          subtitle: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          cta_label?: string
          id?: string
          image_fit?: string
          image_position?: string
          image_url: string
          is_active?: boolean
          link_url?: string
          placement?: string
          sort_order?: number
          subtitle?: string
          title?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          cta_label?: string
          id?: string
          image_fit?: string
          image_position?: string
          image_url?: string
          is_active?: boolean
          link_url?: string
          placement?: string
          sort_order?: number
          subtitle?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      house_transactions: {
        Row: {
          actor_id: string | null
          amount: number
          balance_after: number
          bet_id: string | null
          created_at: string
          id: string
          kind: string
          reason: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          amount: number
          balance_after: number
          bet_id?: string | null
          created_at?: string
          id?: string
          kind: string
          reason?: string | null
          user_id?: string | null
        }
        Update: {
          actor_id?: string | null
          amount?: number
          balance_after?: number
          bet_id?: string | null
          created_at?: string
          id?: string
          kind?: string
          reason?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      house_wallet: {
        Row: {
          balance: number
          id: number
          pause_reason: string | null
          payouts_paused: boolean
          total_in: number
          total_out: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          balance?: number
          id?: number
          pause_reason?: string | null
          payouts_paused?: boolean
          total_in?: number
          total_out?: number
          updated_at?: string
        }
        Update: {
          balance?: number
          id?: number
          pause_reason?: string | null
          payouts_paused?: boolean
          total_in?: number
          total_out?: number
          updated_at?: string
        }
        Relationships: []
      }
      kyc_documents: {
        Row: {
          created_at: string
          doc_type: string
          file_url: string
          id: string
          review_note: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          doc_type?: string
          file_url: string
          id?: string
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          doc_type?: string
          file_url?: string
          id?: string
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      leaderboard_achievements: {
        Row: {
          created_at: string
          description: string
          display_order: number
          icon: string
          id: string
          image_url: string | null
          is_active: boolean
          leaderboard_type: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description: string
          display_order?: number
          icon?: string
          id?: string
          image_url?: string | null
          is_active?: boolean
          leaderboard_type?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string
          display_order?: number
          icon?: string
          id?: string
          image_url?: string | null
          is_active?: boolean
          leaderboard_type?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      leaderboard_overrides: {
        Row: {
          draws: number
          id: string
          is_hidden: boolean
          kind: string
          losses: number
          manual_rank: number | null
          name: string
          played: number
          points: number
          top_player: string | null
          total_score: number
          updated_at: string
          wins: number
        }
        ComputedFields: never
        Insert: {
          draws?: number
          id?: string
          is_hidden?: boolean
          kind: string
          losses?: number
          manual_rank?: number | null
          name: string
          played?: number
          points?: number
          top_player?: string | null
          total_score?: number
          updated_at?: string
          wins?: number
        }
        Update: {
          draws?: number
          id?: string
          is_hidden?: boolean
          kind?: string
          losses?: number
          manual_rank?: number | null
          name?: string
          played?: number
          points?: number
          top_player?: string | null
          total_score?: number
          updated_at?: string
          wins?: number
        }
        Relationships: []
      }
      leaderboard_rank_snapshots: {
        Row: {
          board: string
          name: string
          rank: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          board: string
          name: string
          rank: number
          updated_at?: string
        }
        Update: {
          board?: string
          name?: string
          rank?: number
          updated_at?: string
        }
        Relationships: []
      }
      leaderboard_rewards: {
        Row: {
          created_at: string
          description: string | null
          display_order: number
          id: string
          image_url: string | null
          is_active: boolean
          leaderboard_type: string
          rank: number
          reward_value: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          image_url?: string | null
          is_active?: boolean
          leaderboard_type: string
          rank: number
          reward_value: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          image_url?: string | null
          is_active?: boolean
          leaderboard_type?: string
          rank?: number
          reward_value?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      lottery_draws: {
        Row: {
          created_at: string
          draw_at: string | null
          drawn_at: string | null
          id: string
          multiplier: number
          number_max: number
          picks_count: number
          status: string
          title: string
          updated_at: string
          win_count: number
          winning_number: number | null
          winning_numbers: number[] | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          draw_at?: string | null
          drawn_at?: string | null
          id?: string
          multiplier?: number
          number_max?: number
          picks_count?: number
          status?: string
          title?: string
          updated_at?: string
          win_count?: number
          winning_number?: number | null
          winning_numbers?: number[] | null
        }
        Update: {
          created_at?: string
          draw_at?: string | null
          drawn_at?: string | null
          id?: string
          multiplier?: number
          number_max?: number
          picks_count?: number
          status?: string
          title?: string
          updated_at?: string
          win_count?: number
          winning_number?: number | null
          winning_numbers?: number[] | null
        }
        Relationships: []
      }
      lottery_tickets: {
        Row: {
          created_at: string
          draw_id: string
          id: string
          number: number | null
          numbers: number[] | null
          payout: number
          stake: number
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          draw_id: string
          id?: string
          number?: number | null
          numbers?: number[] | null
          payout?: number
          stake: number
          status?: string
          user_id: string
        }
        Update: {
          created_at?: string
          draw_id?: string
          id?: string
          number?: number | null
          numbers?: number[] | null
          payout?: number
          stake?: number
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lottery_tickets_draw_id_fkey"
            columns: ["draw_id"]
            isOneToOne: false
            referencedRelation: "lottery_draws"
            referencedColumns: ["id"]
          },
        ]
      }
      lucky_wheel_campaigns: {
        Row: {
          base_spins_per_user: number
          created_at: string
          created_by: string | null
          display_mode: string
          ends_at: string | null
          id: string
          is_active: boolean
          linked_task_id: string | null
          max_displays_per_user: number | null
          max_unique_users: number | null
          page_path: string
          starts_at: string | null
          subtitle: string | null
          task_spin_points: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          base_spins_per_user?: number
          created_at?: string
          created_by?: string | null
          display_mode?: string
          ends_at?: string | null
          id?: string
          is_active?: boolean
          linked_task_id?: string | null
          max_displays_per_user?: number | null
          max_unique_users?: number | null
          page_path?: string
          starts_at?: string | null
          subtitle?: string | null
          task_spin_points?: number
          title?: string
          updated_at?: string
        }
        Update: {
          base_spins_per_user?: number
          created_at?: string
          created_by?: string | null
          display_mode?: string
          ends_at?: string | null
          id?: string
          is_active?: boolean
          linked_task_id?: string | null
          max_displays_per_user?: number | null
          max_unique_users?: number | null
          page_path?: string
          starts_at?: string | null
          subtitle?: string | null
          task_spin_points?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      lucky_wheel_segments: {
        Row: {
          campaign_id: string
          color_token: string
          created_at: string
          id: string
          label: string
          outcome_kind: string
          reward_amount: number
          sort_order: number
          weight: number
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          color_token?: string
          created_at?: string
          id?: string
          label: string
          outcome_kind?: string
          reward_amount?: number
          sort_order?: number
          weight?: number
        }
        Update: {
          campaign_id?: string
          color_token?: string
          created_at?: string
          id?: string
          label?: string
          outcome_kind?: string
          reward_amount?: number
          sort_order?: number
          weight?: number
        }
        Relationships: [
          {
            foreignKeyName: "lucky_wheel_segments_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "lucky_wheel_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      lucky_wheel_spins: {
        Row: {
          balance_after: number | null
          campaign_id: string
          created_at: string
          id: string
          label: string
          outcome_kind: string
          page_path: string | null
          reward_amount: number
          segment_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          balance_after?: number | null
          campaign_id: string
          created_at?: string
          id?: string
          label: string
          outcome_kind: string
          page_path?: string | null
          reward_amount?: number
          segment_id?: string | null
          user_id: string
        }
        Update: {
          balance_after?: number | null
          campaign_id?: string
          created_at?: string
          id?: string
          label?: string
          outcome_kind?: string
          page_path?: string | null
          reward_amount?: number
          segment_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lucky_wheel_spins_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "lucky_wheel_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lucky_wheel_spins_segment_id_fkey"
            columns: ["segment_id"]
            isOneToOne: false
            referencedRelation: "lucky_wheel_segments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lucky_wheel_spins_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "player_public_usernames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lucky_wheel_spins_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      lucky_wheel_user_state: {
        Row: {
          campaign_id: string
          created_at: string
          display_count: number
          earned_spin_points: number
          id: string
          last_displayed_at: string | null
          last_spun_at: string | null
          spin_count: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          created_at?: string
          display_count?: number
          earned_spin_points?: number
          id?: string
          last_displayed_at?: string | null
          last_spun_at?: string | null
          spin_count?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          campaign_id?: string
          created_at?: string
          display_count?: number
          earned_spin_points?: number
          id?: string
          last_displayed_at?: string | null
          last_spun_at?: string | null
          spin_count?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lucky_wheel_user_state_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "lucky_wheel_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lucky_wheel_user_state_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "player_public_usernames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lucky_wheel_user_state_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      markets: {
        Row: {
          created_at: string
          id: string
          is_open: boolean
          match_id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_open?: boolean
          match_id: string
          name: string
        }
        Update: {
          created_at?: string
          id?: string
          is_open?: boolean
          match_id?: string
          name?: string
        }
        Relationships: [
          {
            foreignKeyName: "markets_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: false
            referencedRelation: "matches"
            referencedColumns: ["id"]
          },
        ]
      }
      matches: {
        Row: {
          away_player_id: string | null
          away_present: boolean
          away_score: number
          away_team_id: string
          category_id: string | null
          created_at: string
          created_by: string | null
          featured_image_fit: string | null
          featured_image_position: string | null
          featured_image_url: string | null
          home_player_id: string | null
          home_present: boolean
          home_score: number
          home_team_id: string
          id: string
          is_archived: boolean
          is_featured: boolean
          is_virtual: boolean
          is_void: boolean
          location: string | null
          lock_time: string | null
          locked_at: string | null
          locked_by: string | null
          marketing_enabled: boolean
          match_kind: string
          name: string
          public_id: string | null
          restrict_repeat_contender: boolean
          settled_at: string | null
          settled_by: string | null
          sport: string
          start_time: string
          status: Database["public"]["Enums"]["match_status"]
          updated_at: string
          virtual_first_blood_team_id: string | null
          virtual_round_batch_id: string | null
          virtual_round_id: string | null
          winner_team_id: string | null
        }
        ComputedFields: never
        Insert: {
          away_player_id?: string | null
          away_present?: boolean
          away_score?: number
          away_team_id: string
          category_id?: string | null
          created_at?: string
          created_by?: string | null
          featured_image_fit?: string | null
          featured_image_position?: string | null
          featured_image_url?: string | null
          home_player_id?: string | null
          home_present?: boolean
          home_score?: number
          home_team_id: string
          id?: string
          is_archived?: boolean
          is_featured?: boolean
          is_virtual?: boolean
          is_void?: boolean
          location?: string | null
          lock_time?: string | null
          locked_at?: string | null
          locked_by?: string | null
          marketing_enabled?: boolean
          match_kind?: string
          name: string
          public_id?: string | null
          restrict_repeat_contender?: boolean
          settled_at?: string | null
          settled_by?: string | null
          sport?: string
          start_time: string
          status: Database["public"]["Enums"]["match_status"]
          updated_at?: string
          virtual_first_blood_team_id?: string | null
          virtual_round_batch_id?: string | null
          virtual_round_id?: string | null
          winner_team_id?: string | null
        }
        Update: {
          away_player_id?: string | null
          away_present?: boolean
          away_score?: number
          away_team_id?: string
          category_id?: string | null
          created_at?: string
          created_by?: string | null
          featured_image_fit?: string | null
          featured_image_position?: string | null
          featured_image_url?: string | null
          home_player_id?: string | null
          home_present?: boolean
          home_score?: number
          home_team_id?: string
          id?: string
          is_archived?: boolean
          is_featured?: boolean
          is_virtual?: boolean
          is_void?: boolean
          location?: string | null
          lock_time?: string | null
          locked_at?: string | null
          locked_by?: string | null
          marketing_enabled?: boolean
          match_kind?: string
          name?: string
          public_id?: string | null
          restrict_repeat_contender?: boolean
          settled_at?: string | null
          settled_by?: string | null
          sport?: string
          start_time?: string
          status?: Database["public"]["Enums"]["match_status"]
          updated_at?: string
          virtual_first_blood_team_id?: string | null
          virtual_round_batch_id?: string | null
          virtual_round_id?: string | null
          winner_team_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "matches_away_player_id_fkey"
            columns: ["away_player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "matches_away_team_id_fkey"
            columns: ["away_team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "matches_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "matches_home_player_id_fkey"
            columns: ["home_player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "matches_home_team_id_fkey"
            columns: ["home_team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "matches_winner_team_id_fkey"
            columns: ["winner_team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      mcp_audit_logs: {
        Row: {
          actor_role: string
          client_id: string | null
          created_at: string
          error_message: string | null
          id: string
          input_summary: NonNullable<Json>
          result_summary: NonNullable<Json>
          success: boolean
          target_id: string | null
          target_type: string | null
          tool_name: string
          user_email: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          actor_role: string
          client_id?: string | null
          created_at?: string
          error_message?: string | null
          id?: string
          input_summary?: NonNullable<Json>
          result_summary?: NonNullable<Json>
          success?: boolean
          target_id?: string | null
          target_type?: string | null
          tool_name: string
          user_email?: string | null
          user_id: string
        }
        Update: {
          actor_role?: string
          client_id?: string | null
          created_at?: string
          error_message?: string | null
          id?: string
          input_summary?: NonNullable<Json>
          result_summary?: NonNullable<Json>
          success?: boolean
          target_id?: string | null
          target_type?: string | null
          tool_name?: string
          user_email?: string | null
          user_id?: string
        }
        Relationships: []
      }
      motivational_content: {
        Row: {
          created_at: string
          id: string
          idx: number
          kind: string
          text: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          idx: number
          kind: string
          text: string
        }
        Update: {
          created_at?: string
          id?: string
          idx?: number
          kind?: string
          text?: string
        }
        Relationships: []
      }
      news: {
        Row: {
          body: string | null
          created_at: string
          id: string
          image_url: string | null
          is_active: boolean
          link_url: string | null
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          id?: string
          image_url?: string | null
          is_active?: boolean
          link_url?: string | null
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          body?: string | null
          created_at?: string
          id?: string
          image_url?: string | null
          is_active?: boolean
          link_url?: string | null
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      notification_prefs: {
        Row: {
          bet_results: boolean
          chat_mentions: boolean
          daily_streak: boolean
          match_starting: boolean
          promotions: boolean
          push_enabled: boolean
          referrals: boolean
          rewards: boolean
          ticket_replies: boolean
          updated_at: string
          user_id: string
          vip_tier_up: boolean
          withdrawals: boolean
        }
        ComputedFields: never
        Insert: {
          bet_results?: boolean
          chat_mentions?: boolean
          daily_streak?: boolean
          match_starting?: boolean
          promotions?: boolean
          push_enabled?: boolean
          referrals?: boolean
          rewards?: boolean
          ticket_replies?: boolean
          updated_at?: string
          user_id: string
          vip_tier_up?: boolean
          withdrawals?: boolean
        }
        Update: {
          bet_results?: boolean
          chat_mentions?: boolean
          daily_streak?: boolean
          match_starting?: boolean
          promotions?: boolean
          push_enabled?: boolean
          referrals?: boolean
          rewards?: boolean
          ticket_replies?: boolean
          updated_at?: string
          user_id?: string
          vip_tier_up?: boolean
          withdrawals?: boolean
        }
        Relationships: []
      }
      notifications: {
        Row: {
          body: string | null
          created_at: string
          id: string
          image_url: string | null
          is_read: boolean
          link: string | null
          skip_push: boolean
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          id?: string
          image_url?: string | null
          is_read?: boolean
          link?: string | null
          skip_push?: boolean
          title: string
          user_id: string
        }
        Update: {
          body?: string | null
          created_at?: string
          id?: string
          image_url?: string | null
          is_read?: boolean
          link?: string | null
          skip_push?: boolean
          title?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "player_public_usernames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      odds: {
        Row: {
          future_candidate_type: string | null
          future_emblem_url: string | null
          future_live_opponent: string | null
          future_live_outcome: string | null
          future_live_score: string | null
          future_match_id: string | null
          future_match_side: string | null
          future_next_at: string | null
          future_next_title: string | null
          future_progress: NonNullable<Json>
          future_status: string
          id: string
          is_winner: boolean | null
          label: string
          market_id: string
          updated_at: string
          value: number
        }
        ComputedFields: never
        Insert: {
          future_candidate_type?: string | null
          future_emblem_url?: string | null
          future_live_opponent?: string | null
          future_live_outcome?: string | null
          future_live_score?: string | null
          future_match_id?: string | null
          future_match_side?: string | null
          future_next_at?: string | null
          future_next_title?: string | null
          future_progress?: NonNullable<Json>
          future_status?: string
          id?: string
          is_winner?: boolean | null
          label: string
          market_id: string
          updated_at?: string
          value: number
        }
        Update: {
          future_candidate_type?: string | null
          future_emblem_url?: string | null
          future_live_opponent?: string | null
          future_live_outcome?: string | null
          future_live_score?: string | null
          future_match_id?: string | null
          future_match_side?: string | null
          future_next_at?: string | null
          future_next_title?: string | null
          future_progress?: NonNullable<Json>
          future_status?: string
          id?: string
          is_winner?: boolean | null
          label?: string
          market_id?: string
          updated_at?: string
          value?: number
        }
        Relationships: [
          {
            foreignKeyName: "odds_future_match_id_fkey"
            columns: ["future_match_id"]
            isOneToOne: false
            referencedRelation: "matches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "odds_market_id_fkey"
            columns: ["market_id"]
            isOneToOne: false
            referencedRelation: "markets"
            referencedColumns: ["id"]
          },
        ]
      }
      players: {
        Row: {
          avatar_url: string | null
          created_at: string
          id: string
          is_substitute: boolean
          name: string
          position: string | null
          team_id: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          id?: string
          is_substitute?: boolean
          name: string
          position?: string | null
          team_id?: string | null
          user_id?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          id?: string
          is_substitute?: boolean
          name?: string
          position?: string | null
          team_id?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "players_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "players_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "player_public_usernames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "players_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      poll_votes: {
        Row: {
          created_at: string
          id: string
          poll_id: string
          selected_index: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          poll_id: string
          selected_index: number
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          poll_id?: string
          selected_index?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "poll_votes_poll_id_fkey"
            columns: ["poll_id"]
            isOneToOne: false
            referencedRelation: "polls"
            referencedColumns: ["id"]
          },
        ]
      }
      polls: {
        Row: {
          closes_at: string | null
          created_at: string
          id: string
          is_active: boolean
          options: NonNullable<Json>
          question: string
        }
        ComputedFields: never
        Insert: {
          closes_at?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          options?: NonNullable<Json>
          question: string
        }
        Update: {
          closes_at?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          options?: NonNullable<Json>
          question?: string
        }
        Relationships: []
      }
      popup_ads: {
        Row: {
          body_text: string | null
          created_at: string
          cta_label: string | null
          cta_subtitle: string | null
          cta_title: string | null
          display_order: number
          ends_at: string | null
          headline: string | null
          id: string
          image_url: string | null
          is_active: boolean
          link_url: string | null
          pages: string[]
          promo_badge: string | null
          size: string
          starts_at: string | null
          title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body_text?: string | null
          created_at?: string
          cta_label?: string | null
          cta_subtitle?: string | null
          cta_title?: string | null
          display_order?: number
          ends_at?: string | null
          headline?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          link_url?: string | null
          pages?: string[]
          promo_badge?: string | null
          size?: string
          starts_at?: string | null
          title?: string | null
          updated_at?: string
        }
        Update: {
          body_text?: string | null
          created_at?: string
          cta_label?: string | null
          cta_subtitle?: string | null
          cta_title?: string | null
          display_order?: number
          ends_at?: string | null
          headline?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          link_url?: string | null
          pages?: string[]
          promo_badge?: string | null
          size?: string
          starts_at?: string | null
          title?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          accepted_terms: boolean
          avatar_url: string | null
          ban_reason: string | null
          bg_preference_fit: string | null
          bg_preference_position: string | null
          bg_preference_url: string | null
          chat_color: string | null
          country: string | null
          created_at: string
          discord_full_name: string | null
          discord_username: string | null
          email: string
          emblem_status: string | null
          force_logout_at: string | null
          full_name: string
          gang_emblem_url: string | null
          gang_name: string | null
          gang_type: Database["public"]["Enums"]["gang_type"] | null
          id: string
          ingame_name: string | null
          is_banned: boolean
          is_muted: boolean
          is_restricted: boolean
          last_login_date: string | null
          longest_streak: number
          mute_reason: string | null
          phone: string | null
          profile_banner_url: string | null
          profile_title: string | null
          referral_code: string | null
          referred_by: string | null
          region: string | null
          restrict_reason: string | null
          showcase_achievement_ids: string[]
          special_id: string | null
          streak_days: number
          theme_preference: string | null
          token_balance: number
          updated_at: string
          vip_tier: string
          xp: number
        }
        ComputedFields: never
        Insert: {
          accepted_terms?: boolean
          avatar_url?: string | null
          ban_reason?: string | null
          bg_preference_fit?: string | null
          bg_preference_position?: string | null
          bg_preference_url?: string | null
          chat_color?: string | null
          country?: string | null
          created_at?: string
          discord_full_name?: string | null
          discord_username?: string | null
          email: string
          emblem_status?: string | null
          force_logout_at?: string | null
          full_name: string
          gang_emblem_url?: string | null
          gang_name?: string | null
          gang_type?: Database["public"]["Enums"]["gang_type"] | null
          id?: string
          ingame_name?: string | null
          is_banned?: boolean
          is_muted?: boolean
          is_restricted?: boolean
          last_login_date?: string | null
          longest_streak?: number
          mute_reason?: string | null
          phone?: string | null
          profile_banner_url?: string | null
          profile_title?: string | null
          referral_code?: string | null
          referred_by?: string | null
          region?: string | null
          restrict_reason?: string | null
          showcase_achievement_ids?: string[]
          special_id?: string | null
          streak_days?: number
          theme_preference?: string | null
          token_balance?: number
          updated_at?: string
          vip_tier?: string
          xp?: number
        }
        Update: {
          accepted_terms?: boolean
          avatar_url?: string | null
          ban_reason?: string | null
          bg_preference_fit?: string | null
          bg_preference_position?: string | null
          bg_preference_url?: string | null
          chat_color?: string | null
          country?: string | null
          created_at?: string
          discord_full_name?: string | null
          discord_username?: string | null
          email?: string
          emblem_status?: string | null
          force_logout_at?: string | null
          full_name?: string
          gang_emblem_url?: string | null
          gang_name?: string | null
          gang_type?: Database["public"]["Enums"]["gang_type"] | null
          id?: string
          ingame_name?: string | null
          is_banned?: boolean
          is_muted?: boolean
          is_restricted?: boolean
          last_login_date?: string | null
          longest_streak?: number
          mute_reason?: string | null
          phone?: string | null
          profile_banner_url?: string | null
          profile_title?: string | null
          referral_code?: string | null
          referred_by?: string | null
          region?: string | null
          restrict_reason?: string | null
          showcase_achievement_ids?: string[]
          special_id?: string | null
          streak_days?: number
          theme_preference?: string | null
          token_balance?: number
          updated_at?: string
          vip_tier?: string
          xp?: number
        }
        Relationships: []
      }
      promo_code_requests: {
        Row: {
          admin_note: string | null
          amount: number
          created_at: string
          generated_code: string | null
          id: string
          promo_id: string | null
          reason: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          usage_limit: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_note?: string | null
          amount: number
          created_at?: string
          generated_code?: string | null
          id?: string
          promo_id?: string | null
          reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          usage_limit?: number
          user_id: string
        }
        Update: {
          admin_note?: string | null
          amount?: number
          created_at?: string
          generated_code?: string | null
          id?: string
          promo_id?: string | null
          reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          usage_limit?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "promo_code_requests_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "player_public_usernames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "promo_code_requests_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      promo_codes: {
        Row: {
          amount: number
          code: string
          created_at: string
          created_by: string | null
          expires_at: string | null
          id: string
          is_active: boolean
          max_uses: number | null
          target_user_ids: string[] | null
          usage_limit: number
          used_count: number
        }
        ComputedFields: never
        Insert: {
          amount: number
          code: string
          created_at?: string
          created_by?: string | null
          expires_at?: string | null
          id?: string
          is_active?: boolean
          max_uses?: number | null
          target_user_ids?: string[] | null
          usage_limit?: number
          used_count?: number
        }
        Update: {
          amount?: number
          code?: string
          created_at?: string
          created_by?: string | null
          expires_at?: string | null
          id?: string
          is_active?: boolean
          max_uses?: number | null
          target_user_ids?: string[] | null
          usage_limit?: number
          used_count?: number
        }
        Relationships: []
      }
      promo_redemptions: {
        Row: {
          amount: number
          created_at: string
          id: string
          promo_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          id?: string
          promo_id: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          promo_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "promo_redemptions_promo_id_fkey"
            columns: ["promo_id"]
            isOneToOne: false
            referencedRelation: "promo_codes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "promo_redemptions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "player_public_usernames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "promo_redemptions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      push_delivery_log: {
        Row: {
          created_at: string
          delivered_at: string | null
          last_error: string | null
          notification_id: string
          removed_count: number
          sent_count: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          delivered_at?: string | null
          last_error?: string | null
          notification_id: string
          removed_count?: number
          sent_count?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          delivered_at?: string | null
          last_error?: string | null
          notification_id?: string
          removed_count?: number
          sent_count?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "push_delivery_log_notification_id_fkey"
            columns: ["notification_id"]
            isOneToOne: false
            referencedRelation: "notifications"
            referencedColumns: ["id"]
          },
        ]
      }
      push_subscriptions: {
        Row: {
          auth_key: string
          created_at: string
          disabled_at: string | null
          enabled: boolean
          endpoint: string
          failure_count: number
          id: string
          last_seen_at: string
          locale: string | null
          p256dh: string
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          auth_key: string
          created_at?: string
          disabled_at?: string | null
          enabled?: boolean
          endpoint: string
          failure_count?: number
          id?: string
          last_seen_at: string
          locale?: string | null
          p256dh: string
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          auth_key?: string
          created_at?: string
          disabled_at?: string | null
          enabled?: boolean
          endpoint?: string
          failure_count?: number
          id?: string
          last_seen_at?: string
          locale?: string | null
          p256dh?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      recurring_push_settings: {
        Row: {
          body: string
          cadence: string
          cycles_content: string | null
          enabled: boolean
          end_hour_utc: number
          hour_utc: number | null
          key: string
          label: string
          last_sent_at: string | null
          last_sent_slot: string | null
          link: string
          next_index: number
          sort_order: number
          start_hour_utc: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body?: string
          cadence: string
          cycles_content?: string | null
          enabled?: boolean
          end_hour_utc?: number
          hour_utc?: number | null
          key: string
          label: string
          last_sent_at?: string | null
          last_sent_slot?: string | null
          link?: string
          next_index?: number
          sort_order?: number
          start_hour_utc?: number
          title: string
          updated_at?: string
        }
        Update: {
          body?: string
          cadence?: string
          cycles_content?: string | null
          enabled?: boolean
          end_hour_utc?: number
          hour_utc?: number | null
          key?: string
          label?: string
          last_sent_at?: string | null
          last_sent_slot?: string | null
          link?: string
          next_index?: number
          sort_order?: number
          start_hour_utc?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      referral_redemptions: {
        Row: {
          code: string
          created_at: string
          id: string
          referee_bonus: number
          referrer_bonus: number
          referrer_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          id?: string
          referee_bonus?: number
          referrer_bonus?: number
          referrer_id: string
          user_id: string
        }
        Update: {
          code?: string
          created_at?: string
          id?: string
          referee_bonus?: number
          referrer_bonus?: number
          referrer_id?: string
          user_id?: string
        }
        Relationships: []
      }
      referrals: {
        Row: {
          created_at: string
          id: string
          referee_bonus: number
          referee_id: string
          referrer_bonus: number
          referrer_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          referee_bonus?: number
          referee_id: string
          referrer_bonus?: number
          referrer_id: string
        }
        Update: {
          created_at?: string
          id?: string
          referee_bonus?: number
          referee_id?: string
          referrer_bonus?: number
          referrer_id?: string
        }
        Relationships: []
      }
      scheduled_pushes: {
        Row: {
          body: string
          created_at: string
          created_by: string
          error: string | null
          id: string
          image: string | null
          last_active_days: number | null
          link: string
          locale: string
          repeat_interval: string
          role: string
          scheduled_for: string
          sent_at: string | null
          sent_count: number
          status: string
          title: string
          total_count: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body?: string
          created_at?: string
          created_by: string
          error?: string | null
          id?: string
          image?: string | null
          last_active_days?: number | null
          link?: string
          locale?: string
          repeat_interval?: string
          role?: string
          scheduled_for: string
          sent_at?: string | null
          sent_count?: number
          status?: string
          title: string
          total_count?: number
          updated_at?: string
        }
        Update: {
          body?: string
          created_at?: string
          created_by?: string
          error?: string | null
          id?: string
          image?: string | null
          last_active_days?: number | null
          link?: string
          locale?: string
          repeat_interval?: string
          role?: string
          scheduled_for?: string
          sent_at?: string | null
          sent_count?: number
          status?: string
          title?: string
          total_count?: number
          updated_at?: string
        }
        Relationships: []
      }
      season_points: {
        Row: {
          correct_scores: number
          id: string
          points: number
          season_id: string
          updated_at: string
          user_id: string
          wins: number
        }
        ComputedFields: never
        Insert: {
          correct_scores?: number
          id?: string
          points?: number
          season_id: string
          updated_at?: string
          user_id: string
          wins?: number
        }
        Update: {
          correct_scores?: number
          id?: string
          points?: number
          season_id?: string
          updated_at?: string
          user_id?: string
          wins?: number
        }
        Relationships: [
          {
            foreignKeyName: "season_points_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      seasons: {
        Row: {
          banner_url: string | null
          created_at: string
          description: string | null
          ends_at: string
          id: string
          is_active: boolean
          name: string
          reward_structure: Json | null
          starts_at: string
        }
        ComputedFields: never
        Insert: {
          banner_url?: string | null
          created_at?: string
          description?: string | null
          ends_at: string
          id?: string
          is_active?: boolean
          name: string
          reward_structure?: Json | null
          starts_at: string
        }
        Update: {
          banner_url?: string | null
          created_at?: string
          description?: string | null
          ends_at?: string
          id?: string
          is_active?: boolean
          name?: string
          reward_structure?: Json | null
          starts_at?: string
        }
        Relationships: []
      }
      shop_items: {
        Row: {
          cost: number
          created_at: string
          description: string | null
          id: string
          image_url: string | null
          is_active: boolean
          name: string
          stock: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cost?: number
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          name: string
          stock?: number | null
          updated_at?: string
        }
        Update: {
          cost?: number
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          name?: string
          stock?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      shop_redemptions: {
        Row: {
          cost: number
          created_at: string
          id: string
          item_id: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cost?: number
          created_at?: string
          id?: string
          item_id: string
          status?: string
          user_id: string
        }
        Update: {
          cost?: number
          created_at?: string
          id?: string
          item_id?: string
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "shop_redemptions_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "shop_items"
            referencedColumns: ["id"]
          },
        ]
      }
      spins: {
        Row: {
          amount: number
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      spotlights: {
        Row: {
          created_at: string
          created_by: string | null
          expires_at: string | null
          headline: string
          id: string
          is_active: boolean
          message: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          expires_at?: string | null
          headline: string
          id?: string
          is_active?: boolean
          message?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          expires_at?: string | null
          headline?: string
          id?: string
          is_active?: boolean
          message?: string | null
          user_id?: string
        }
        Relationships: []
      }
      support_tickets: {
        Row: {
          assigned_to: string | null
          created_at: string
          id: string
          status: Database["public"]["Enums"]["ticket_status"]
          subject: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          created_at?: string
          id?: string
          status: Database["public"]["Enums"]["ticket_status"]
          subject: string
          updated_at?: string
          user_id: string
        }
        Update: {
          assigned_to?: string | null
          created_at?: string
          id?: string
          status?: Database["public"]["Enums"]["ticket_status"]
          subject?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_tickets_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "player_public_usernames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_tickets_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      survey_responses: {
        Row: {
          answers: NonNullable<Json>
          created_at: string
          id: string
          status: string
          survey_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          created_at?: string
          id?: string
          status?: string
          survey_id: string
          user_id: string
        }
        Update: {
          answers?: NonNullable<Json>
          created_at?: string
          id?: string
          status?: string
          survey_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "survey_responses_survey_id_fkey"
            columns: ["survey_id"]
            isOneToOne: false
            referencedRelation: "surveys"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "survey_responses_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "player_public_usernames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "survey_responses_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      surveys: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          expires_at: string | null
          id: string
          is_active: boolean
          questions: NonNullable<Json>
          target_user_ids: string[] | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          expires_at?: string | null
          id?: string
          is_active?: boolean
          questions?: NonNullable<Json>
          target_user_ids?: string[] | null
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          expires_at?: string | null
          id?: string
          is_active?: boolean
          questions?: NonNullable<Json>
          target_user_ids?: string[] | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      task_tiers: {
        Row: {
          created_at: string
          id: string
          reward_kind: string
          reward_value: string
          target_value: number
          task_id: string
          tier_order: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          reward_kind: string
          reward_value: string
          target_value: number
          task_id: string
          tier_order: number
        }
        Update: {
          created_at?: string
          id?: string
          reward_kind?: string
          reward_value?: string
          target_value?: number
          task_id?: string
          tier_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "task_tiers_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      tasks: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          monitor_metric: string
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          monitor_metric: string
          name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          monitor_metric?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      teams: {
        Row: {
          created_at: string
          gang_type: Database["public"]["Enums"]["gang_type"] | null
          id: string
          linked_user_id: string | null
          logo_url: string | null
          name: string
          sport: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          gang_type?: Database["public"]["Enums"]["gang_type"] | null
          id?: string
          linked_user_id?: string | null
          logo_url?: string | null
          name: string
          sport?: string
        }
        Update: {
          created_at?: string
          gang_type?: Database["public"]["Enums"]["gang_type"] | null
          id?: string
          linked_user_id?: string | null
          logo_url?: string | null
          name?: string
          sport?: string
        }
        Relationships: [
          {
            foreignKeyName: "teams_linked_user_id_fkey"
            columns: ["linked_user_id"]
            isOneToOne: false
            referencedRelation: "player_public_usernames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "teams_linked_user_id_fkey"
            columns: ["linked_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_messages: {
        Row: {
          content: string | null
          created_at: string
          id: string
          image_url: string | null
          is_ai: boolean
          ticket_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          created_at?: string
          id?: string
          image_url?: string | null
          is_ai?: boolean
          ticket_id: string
          user_id: string
        }
        Update: {
          content?: string | null
          created_at?: string
          id?: string
          image_url?: string | null
          is_ai?: boolean
          ticket_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ticket_messages_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "support_tickets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ticket_messages_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "player_public_usernames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ticket_messages_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      token_requests: {
        Row: {
          amount: number
          created_at: string
          id: string
          note: string | null
          proof_image_url: string | null
          review_note: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: Database["public"]["Enums"]["token_request_status"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          id?: string
          note?: string | null
          proof_image_url?: string | null
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["token_request_status"]
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          note?: string | null
          proof_image_url?: string | null
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["token_request_status"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "token_requests_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "player_public_usernames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "token_requests_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      token_transactions: {
        Row: {
          amount: number
          balance_after: number
          created_at: string
          description: string | null
          id: string
          kind: string
          metadata: Json | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          balance_after: number
          created_at?: string
          description?: string | null
          id?: string
          kind: string
          metadata?: Json | null
          user_id: string
        }
        Update: {
          amount?: number
          balance_after?: number
          created_at?: string
          description?: string | null
          id?: string
          kind?: string
          metadata?: Json | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "token_transactions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "player_public_usernames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "token_transactions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      tournament_matches: {
        Row: {
          created_at: string
          id: string
          label: string | null
          live_events: NonNullable<Json>
          live_started_at: string | null
          match_id: string | null
          next_match_id: string | null
          next_slot: string | null
          participant_a_id: string | null
          participant_b_id: string | null
          result_label: string | null
          round: number
          round_name: string | null
          scheduled_at: string | null
          score_a: number | null
          score_b: number | null
          slot: number
          status: string
          tournament_id: string
          updated_at: string
          winner_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          label?: string | null
          live_events?: NonNullable<Json>
          live_started_at?: string | null
          match_id?: string | null
          next_match_id?: string | null
          next_slot?: string | null
          participant_a_id?: string | null
          participant_b_id?: string | null
          result_label?: string | null
          round: number
          round_name?: string | null
          scheduled_at?: string | null
          score_a?: number | null
          score_b?: number | null
          slot: number
          status?: string
          tournament_id: string
          updated_at?: string
          winner_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          label?: string | null
          live_events?: NonNullable<Json>
          live_started_at?: string | null
          match_id?: string | null
          next_match_id?: string | null
          next_slot?: string | null
          participant_a_id?: string | null
          participant_b_id?: string | null
          result_label?: string | null
          round?: number
          round_name?: string | null
          scheduled_at?: string | null
          score_a?: number | null
          score_b?: number | null
          slot?: number
          status?: string
          tournament_id?: string
          updated_at?: string
          winner_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tournament_matches_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: false
            referencedRelation: "matches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tournament_matches_next_match_id_fkey"
            columns: ["next_match_id"]
            isOneToOne: false
            referencedRelation: "tournament_matches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tournament_matches_participant_a_id_fkey"
            columns: ["participant_a_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tournament_matches_participant_b_id_fkey"
            columns: ["participant_b_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tournament_matches_tournament_id_fkey"
            columns: ["tournament_id"]
            isOneToOne: false
            referencedRelation: "tournaments"
            referencedColumns: ["id"]
          },
        ]
      }
      tournament_participants: {
        Row: {
          created_at: string
          current_round: number
          eliminated_round: number | null
          id: string
          is_disqualified: boolean
          is_eliminated: boolean
          logo_url: string | null
          name: string
          seed: number | null
          tournament_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_round?: number
          eliminated_round?: number | null
          id?: string
          is_disqualified?: boolean
          is_eliminated?: boolean
          logo_url?: string | null
          name: string
          seed?: number | null
          tournament_id: string
        }
        Update: {
          created_at?: string
          current_round?: number
          eliminated_round?: number | null
          id?: string
          is_disqualified?: boolean
          is_eliminated?: boolean
          logo_url?: string | null
          name?: string
          seed?: number | null
          tournament_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tournament_participants_tournament_id_fkey"
            columns: ["tournament_id"]
            isOneToOne: false
            referencedRelation: "tournaments"
            referencedColumns: ["id"]
          },
        ]
      }
      tournaments: {
        Row: {
          booking_closes_at: string | null
          bracket: Json | null
          bracket_size: number
          champion_id: string | null
          champion_team_id: string | null
          created_at: string
          created_by: string | null
          current_stage: string | null
          event_date: string | null
          futures_match_id: string | null
          id: string
          is_featured: boolean
          kind: string
          name: string
          next_stage_at: string | null
          runner_up_team_id: string | null
          stage_gap_seconds: number
          stage_live_ends_at: string | null
          stage_live_seconds: number
          starts_at: string | null
          status: string
          tagline: string | null
          team_ids: string[] | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          booking_closes_at?: string | null
          bracket?: Json | null
          bracket_size?: number
          champion_id?: string | null
          champion_team_id?: string | null
          created_at?: string
          created_by?: string | null
          current_stage?: string | null
          event_date?: string | null
          futures_match_id?: string | null
          id?: string
          is_featured?: boolean
          kind?: string
          name: string
          next_stage_at?: string | null
          runner_up_team_id?: string | null
          stage_gap_seconds?: number
          stage_live_ends_at?: string | null
          stage_live_seconds?: number
          starts_at?: string | null
          status?: string
          tagline?: string | null
          team_ids?: string[] | null
          updated_at?: string
        }
        Update: {
          booking_closes_at?: string | null
          bracket?: Json | null
          bracket_size?: number
          champion_id?: string | null
          champion_team_id?: string | null
          created_at?: string
          created_by?: string | null
          current_stage?: string | null
          event_date?: string | null
          futures_match_id?: string | null
          id?: string
          is_featured?: boolean
          kind?: string
          name?: string
          next_stage_at?: string | null
          runner_up_team_id?: string | null
          stage_gap_seconds?: number
          stage_live_ends_at?: string | null
          stage_live_seconds?: number
          starts_at?: string | null
          status?: string
          tagline?: string | null
          team_ids?: string[] | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tournaments_champion_fk"
            columns: ["champion_id"]
            isOneToOne: false
            referencedRelation: "tournament_participants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tournaments_futures_match_id_fkey"
            columns: ["futures_match_id"]
            isOneToOne: false
            referencedRelation: "matches"
            referencedColumns: ["id"]
          },
        ]
      }
      trivia_attempts: {
        Row: {
          created_at: string
          id: string
          is_correct: boolean
          question_id: string
          reward: number
          selected_index: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_correct?: boolean
          question_id: string
          reward?: number
          selected_index: number
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_correct?: boolean
          question_id?: string
          reward?: number
          selected_index?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "trivia_attempts_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "trivia_questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trivia_attempts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "player_public_usernames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trivia_attempts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      trivia_questions: {
        Row: {
          correct_index: number
          created_at: string
          id: string
          is_active: boolean
          options: NonNullable<Json>
          question: string
          reward: number
        }
        ComputedFields: never
        Insert: {
          correct_index: number
          created_at?: string
          id?: string
          is_active?: boolean
          options?: NonNullable<Json>
          question: string
          reward?: number
        }
        Update: {
          correct_index?: number
          created_at?: string
          id?: string
          is_active?: boolean
          options?: NonNullable<Json>
          question?: string
          reward?: number
        }
        Relationships: []
      }
      tutorial_states: {
        Row: {
          completed_at: string | null
          created_at: string
          current_step: number
          id: string
          remind_after: string | null
          started_at: string | null
          status: string
          tour_key: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          current_step?: number
          id?: string
          remind_after?: string | null
          started_at?: string | null
          status?: string
          tour_key: string
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          current_step?: number
          id?: string
          remind_after?: string | null
          started_at?: string | null
          status?: string
          tour_key?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tutorial_states_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "player_public_usernames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tutorial_states_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_achievements: {
        Row: {
          awarded_at: string
          code: string
          description: string | null
          icon: string | null
          id: string
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          awarded_at?: string
          code: string
          description?: string | null
          icon?: string | null
          id?: string
          title: string
          user_id: string
        }
        Update: {
          awarded_at?: string
          code?: string
          description?: string | null
          icon?: string | null
          id?: string
          title?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_achievements_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "player_public_usernames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_achievements_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_challenge_progress: {
        Row: {
          challenge_id: string
          claimed_at: string | null
          completed_at: string | null
          created_at: string
          id: string
          period_key: string
          progress: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          challenge_id: string
          claimed_at?: string | null
          completed_at?: string | null
          created_at?: string
          id?: string
          period_key: string
          progress?: number
          user_id: string
        }
        Update: {
          challenge_id?: string
          claimed_at?: string | null
          completed_at?: string | null
          created_at?: string
          id?: string
          period_key?: string
          progress?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_challenge_progress_challenge_id_fkey"
            columns: ["challenge_id"]
            isOneToOne: false
            referencedRelation: "challenges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_challenge_progress_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "player_public_usernames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_challenge_progress_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_gifts: {
        Row: {
          amount: number
          claimed_at: string | null
          created_at: string
          created_by: string | null
          id: string
          message: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          claimed_at?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          message?: string | null
          status?: string
          user_id: string
        }
        Update: {
          amount?: number
          claimed_at?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          message?: string | null
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_gifts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "player_public_usernames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_gifts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_sessions: {
        Row: {
          browser: string | null
          device_type: string | null
          ip_address: string | null
          last_seen: string
          os: string | null
          route: string | null
          session_start: string
          signed_in_at: string | null
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          browser?: string | null
          device_type?: string | null
          ip_address?: string | null
          last_seen?: string
          os?: string | null
          route?: string | null
          session_start?: string
          signed_in_at?: string | null
          user_agent?: string | null
          user_id: string
        }
        Update: {
          browser?: string | null
          device_type?: string | null
          ip_address?: string | null
          last_seen?: string
          os?: string | null
          route?: string | null
          session_start?: string
          signed_in_at?: string | null
          user_agent?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_sessions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "player_public_usernames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_sessions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_task_progress: {
        Row: {
          completed_at: string | null
          created_at: string
          current_value: number
          id: string
          reward_claimed: boolean
          task_id: string
          tier_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          current_value?: number
          id?: string
          reward_claimed?: boolean
          task_id: string
          tier_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          current_value?: number
          id?: string
          reward_claimed?: boolean
          task_id?: string
          tier_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_task_progress_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_task_progress_tier_id_fkey"
            columns: ["tier_id"]
            isOneToOne: false
            referencedRelation: "task_tiers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_task_progress_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "player_public_usernames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_task_progress_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_tasks: {
        Row: {
          banner_url: string | null
          completed_at: string | null
          created_at: string
          description: string | null
          ends_at: string | null
          id: string
          period: string | null
          progress: number
          reward_kind: string
          reward_tokens: number
          status: string
          target_progress: number
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          banner_url?: string | null
          completed_at?: string | null
          created_at?: string
          description?: string | null
          ends_at?: string | null
          id?: string
          period?: string | null
          progress?: number
          reward_kind?: string
          reward_tokens?: number
          status?: string
          target_progress?: number
          title: string
          user_id: string
        }
        Update: {
          banner_url?: string | null
          completed_at?: string | null
          created_at?: string
          description?: string | null
          ends_at?: string | null
          id?: string
          period?: string | null
          progress?: number
          reward_kind?: string
          reward_tokens?: number
          status?: string
          target_progress?: number
          title?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_tasks_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "player_public_usernames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_tasks_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_virtual_rounds: {
        Row: {
          away_kicks: boolean[]
          away_score: number
          created_at: string
          home_kicks: boolean[]
          home_score: number
          id: string
          match_label: string
          odds: number
          payout: number
          result: string
          side: string
          stake: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          away_kicks?: boolean[]
          away_score?: number
          created_at?: string
          home_kicks?: boolean[]
          home_score?: number
          id?: string
          match_label: string
          odds: number
          payout?: number
          result: string
          side: string
          stake: number
          user_id: string
        }
        Update: {
          away_kicks?: boolean[]
          away_score?: number
          created_at?: string
          home_kicks?: boolean[]
          home_score?: number
          id?: string
          match_label?: string
          odds?: number
          payout?: number
          result?: string
          side?: string
          stake?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_virtual_rounds_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "player_public_usernames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_virtual_rounds_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      video_ads: {
        Row: {
          created_at: string
          display_order: number
          id: string
          is_active: boolean
          skip_label: string
          target_page: string
          title: string | null
          video_url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_order?: number
          id?: string
          is_active?: boolean
          skip_label?: string
          target_page?: string
          title?: string | null
          video_url: string
        }
        Update: {
          created_at?: string
          display_order?: number
          id?: string
          is_active?: boolean
          skip_label?: string
          target_page?: string
          title?: string | null
          video_url?: string
        }
        Relationships: []
      }
      virtual_house_transactions: {
        Row: {
          actor_id: string | null
          amount: number
          balance_after: number
          bet_id: string | null
          created_at: string
          id: string
          kind: string
          match_id: string | null
          reason: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          amount: number
          balance_after: number
          bet_id?: string | null
          created_at?: string
          id?: string
          kind: string
          match_id?: string | null
          reason?: string | null
          user_id?: string | null
        }
        Update: {
          actor_id?: string | null
          amount?: number
          balance_after?: number
          bet_id?: string | null
          created_at?: string
          id?: string
          kind?: string
          match_id?: string | null
          reason?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      virtual_house_wallet: {
        Row: {
          balance: number
          id: number
          total_in: number
          total_out: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          balance?: number
          id?: number
          total_in?: number
          total_out?: number
          updated_at?: string
        }
        Update: {
          balance?: number
          id?: number
          total_in?: number
          total_out?: number
          updated_at?: string
        }
        Relationships: []
      }
      virtual_payout_requests: {
        Row: {
          amount: number
          bet_id: string
          claimed_at: string | null
          created_at: string
          decline_reason: string | null
          id: string
          match_id: string
          reviewed_at: string | null
          reviewed_by: string | null
          stake: number
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          bet_id: string
          claimed_at?: string | null
          created_at?: string
          decline_reason?: string | null
          id?: string
          match_id: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          stake: number
          status?: string
          user_id: string
        }
        Update: {
          amount?: number
          bet_id?: string
          claimed_at?: string | null
          created_at?: string
          decline_reason?: string | null
          id?: string
          match_id?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          stake?: number
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "virtual_payout_requests_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "player_public_usernames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "virtual_payout_requests_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      wager_audit_log: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          id: string
          next: Json | null
          prev: Json | null
          reason: string | null
          wager_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          id?: string
          next?: Json | null
          prev?: Json | null
          reason?: string | null
          wager_id?: string | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          id?: string
          next?: Json | null
          prev?: Json | null
          reason?: string | null
          wager_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "wager_audit_log_wager_id_fkey"
            columns: ["wager_id"]
            isOneToOne: false
            referencedRelation: "wagers"
            referencedColumns: ["id"]
          },
        ]
      }
      wager_dispute_messages: {
        Row: {
          attachments: NonNullable<Json>
          body: string | null
          created_at: string
          dispute_id: string
          id: string
          sender_id: string
          sender_role: string
          wager_id: string
        }
        ComputedFields: never
        Insert: {
          attachments?: NonNullable<Json>
          body?: string | null
          created_at?: string
          dispute_id: string
          id?: string
          sender_id: string
          sender_role?: string
          wager_id: string
        }
        Update: {
          attachments?: NonNullable<Json>
          body?: string | null
          created_at?: string
          dispute_id?: string
          id?: string
          sender_id?: string
          sender_role?: string
          wager_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "wager_dispute_messages_dispute_id_fkey"
            columns: ["dispute_id"]
            isOneToOne: false
            referencedRelation: "wager_disputes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wager_dispute_messages_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "player_public_usernames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wager_dispute_messages_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wager_dispute_messages_wager_id_fkey"
            columns: ["wager_id"]
            isOneToOne: false
            referencedRelation: "wagers"
            referencedColumns: ["id"]
          },
        ]
      }
      wager_disputes: {
        Row: {
          admin_id: string | null
          created_at: string
          evidence_urls: string[]
          id: string
          messages: NonNullable<Json>
          opened_by: string
          reason: string
          resolution_notes: string | null
          status: string
          updated_at: string
          wager_id: string
        }
        ComputedFields: never
        Insert: {
          admin_id?: string | null
          created_at?: string
          evidence_urls?: string[]
          id?: string
          messages?: NonNullable<Json>
          opened_by: string
          reason: string
          resolution_notes?: string | null
          status?: string
          updated_at?: string
          wager_id: string
        }
        Update: {
          admin_id?: string | null
          created_at?: string
          evidence_urls?: string[]
          id?: string
          messages?: NonNullable<Json>
          opened_by?: string
          reason?: string
          resolution_notes?: string | null
          status?: string
          updated_at?: string
          wager_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "wager_disputes_opened_by_fkey"
            columns: ["opened_by"]
            isOneToOne: false
            referencedRelation: "player_public_usernames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wager_disputes_opened_by_fkey"
            columns: ["opened_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wager_disputes_wager_id_fkey"
            columns: ["wager_id"]
            isOneToOne: false
            referencedRelation: "wagers"
            referencedColumns: ["id"]
          },
        ]
      }
      wager_live_events: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          kind: string
          payload: NonNullable<Json>
          wager_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          kind: string
          payload?: NonNullable<Json>
          wager_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          kind?: string
          payload?: NonNullable<Json>
          wager_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "wager_live_events_wager_id_fkey"
            columns: ["wager_id"]
            isOneToOne: false
            referencedRelation: "wagers"
            referencedColumns: ["id"]
          },
        ]
      }
      wager_payments: {
        Row: {
          amount: number
          created_at: string
          id: string
          method: string | null
          notes: string | null
          receipt_url: string | null
          reference: string | null
          status: Database["public"]["Enums"]["wager_payment_status"]
          user_id: string
          verified_at: string | null
          verified_by: string | null
          wager_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          id?: string
          method?: string | null
          notes?: string | null
          receipt_url?: string | null
          reference?: string | null
          status?: Database["public"]["Enums"]["wager_payment_status"]
          user_id: string
          verified_at?: string | null
          verified_by?: string | null
          wager_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          method?: string | null
          notes?: string | null
          receipt_url?: string | null
          reference?: string | null
          status?: Database["public"]["Enums"]["wager_payment_status"]
          user_id?: string
          verified_at?: string | null
          verified_by?: string | null
          wager_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "wager_payments_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "player_public_usernames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wager_payments_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wager_payments_wager_id_fkey"
            columns: ["wager_id"]
            isOneToOne: false
            referencedRelation: "wagers"
            referencedColumns: ["id"]
          },
        ]
      }
      wager_rounds: {
        Row: {
          away_score: number
          created_at: string
          ended_at: string | null
          home_score: number
          id: string
          round_no: number
          wager_id: string
          winner_id: string | null
        }
        ComputedFields: never
        Insert: {
          away_score?: number
          created_at?: string
          ended_at?: string | null
          home_score?: number
          id?: string
          round_no: number
          wager_id: string
          winner_id?: string | null
        }
        Update: {
          away_score?: number
          created_at?: string
          ended_at?: string | null
          home_score?: number
          id?: string
          round_no?: number
          wager_id?: string
          winner_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "wager_rounds_wager_id_fkey"
            columns: ["wager_id"]
            isOneToOne: false
            referencedRelation: "wagers"
            referencedColumns: ["id"]
          },
        ]
      }
      wager_termination_reqs: {
        Row: {
          admin_id: string | null
          admin_notes: string | null
          admin_status: string
          created_at: string
          id: string
          opponent_response: string | null
          opponent_response_at: string | null
          reason: string | null
          requested_by: string
          wager_id: string
        }
        ComputedFields: never
        Insert: {
          admin_id?: string | null
          admin_notes?: string | null
          admin_status?: string
          created_at?: string
          id?: string
          opponent_response?: string | null
          opponent_response_at?: string | null
          reason?: string | null
          requested_by: string
          wager_id: string
        }
        Update: {
          admin_id?: string | null
          admin_notes?: string | null
          admin_status?: string
          created_at?: string
          id?: string
          opponent_response?: string | null
          opponent_response_at?: string | null
          reason?: string | null
          requested_by?: string
          wager_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "wager_termination_reqs_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "player_public_usernames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wager_termination_reqs_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wager_termination_reqs_wager_id_fkey"
            columns: ["wager_id"]
            isOneToOne: false
            referencedRelation: "wagers"
            referencedColumns: ["id"]
          },
        ]
      }
      wager_wallet_txns: {
        Row: {
          admin_id: string | null
          amount: number
          balance_after: number | null
          created_at: string
          id: string
          kind: Database["public"]["Enums"]["wager_txn_kind"]
          notes: string | null
          user_id: string
          wager_id: string | null
          wallet_id: string
        }
        ComputedFields: never
        Insert: {
          admin_id?: string | null
          amount: number
          balance_after?: number | null
          created_at?: string
          id?: string
          kind: Database["public"]["Enums"]["wager_txn_kind"]
          notes?: string | null
          user_id: string
          wager_id?: string | null
          wallet_id: string
        }
        Update: {
          admin_id?: string | null
          amount?: number
          balance_after?: number | null
          created_at?: string
          id?: string
          kind?: Database["public"]["Enums"]["wager_txn_kind"]
          notes?: string | null
          user_id?: string
          wager_id?: string | null
          wallet_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "wager_wallet_txns_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "player_public_usernames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wager_wallet_txns_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wager_wallet_txns_wager_id_fkey"
            columns: ["wager_id"]
            isOneToOne: false
            referencedRelation: "wagers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wager_wallet_txns_wallet_id_fkey"
            columns: ["wallet_id"]
            isOneToOne: false
            referencedRelation: "wager_wallets"
            referencedColumns: ["id"]
          },
        ]
      }
      wager_wallets: {
        Row: {
          balance: number
          created_at: string
          id: string
          locked_balance: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          balance?: number
          created_at?: string
          id?: string
          locked_balance?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          balance?: number
          created_at?: string
          id?: string
          locked_balance?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "wager_wallets_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "player_public_usernames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wager_wallets_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      wagers: {
        Row: {
          activated_at: string | null
          admin_notes: string | null
          agreement: string | null
          bet_type: string
          category: string
          challenger_id: string
          created_at: string
          event_label: string | null
          expires_at: string | null
          final_score_away: number | null
          final_score_home: number | null
          funded_at: string | null
          id: string
          is_draw: boolean
          is_locked: boolean
          live_at: string | null
          loser_id: string | null
          match_id: string | null
          match_starts_at: string | null
          opponent_id: string
          platform_fee_pct: number
          prize_paid: number | null
          public_id: string
          settled_at: string | null
          settlement_notes: string | null
          stake: number
          status: Database["public"]["Enums"]["wager_status"]
          total_pot: number
          updated_at: string
          winner_id: string | null
        }
        ComputedFields: never
        Insert: {
          activated_at?: string | null
          admin_notes?: string | null
          agreement?: string | null
          bet_type?: string
          category?: string
          challenger_id: string
          created_at?: string
          event_label?: string | null
          expires_at?: string | null
          final_score_away?: number | null
          final_score_home?: number | null
          funded_at?: string | null
          id?: string
          is_draw?: boolean
          is_locked?: boolean
          live_at?: string | null
          loser_id?: string | null
          match_id?: string | null
          match_starts_at?: string | null
          opponent_id: string
          platform_fee_pct?: number
          prize_paid?: number | null
          public_id?: string
          settled_at?: string | null
          settlement_notes?: string | null
          stake: number
          status?: Database["public"]["Enums"]["wager_status"]
          total_pot?: number
          updated_at?: string
          winner_id?: string | null
        }
        Update: {
          activated_at?: string | null
          admin_notes?: string | null
          agreement?: string | null
          bet_type?: string
          category?: string
          challenger_id?: string
          created_at?: string
          event_label?: string | null
          expires_at?: string | null
          final_score_away?: number | null
          final_score_home?: number | null
          funded_at?: string | null
          id?: string
          is_draw?: boolean
          is_locked?: boolean
          live_at?: string | null
          loser_id?: string | null
          match_id?: string | null
          match_starts_at?: string | null
          opponent_id?: string
          platform_fee_pct?: number
          prize_paid?: number | null
          public_id?: string
          settled_at?: string | null
          settlement_notes?: string | null
          stake?: number
          status?: Database["public"]["Enums"]["wager_status"]
          total_pot?: number
          updated_at?: string
          winner_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "wagers_challenger_id_fkey"
            columns: ["challenger_id"]
            isOneToOne: false
            referencedRelation: "player_public_usernames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wagers_challenger_id_fkey"
            columns: ["challenger_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wagers_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: false
            referencedRelation: "matches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wagers_opponent_id_fkey"
            columns: ["opponent_id"]
            isOneToOne: false
            referencedRelation: "player_public_usernames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wagers_opponent_id_fkey"
            columns: ["opponent_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      watchlist: {
        Row: {
          created_at: string
          entity_id: string
          entity_type: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          entity_id: string
          entity_type: string
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          entity_id?: string
          entity_type?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "watchlist_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "player_public_usernames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "watchlist_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      withdrawal_requests: {
        Row: {
          admin_note: string | null
          amount: number
          created_at: string
          gang_name: string
          id: string
          ingame_name: string
          reviewed_at: string | null
          reviewed_by: string | null
          status: Database["public"]["Enums"]["withdrawal_status"]
          ticket_ref: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_note?: string | null
          amount: number
          created_at?: string
          gang_name: string
          id?: string
          ingame_name: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["withdrawal_status"]
          ticket_ref?: string | null
          user_id: string
        }
        Update: {
          admin_note?: string | null
          amount?: number
          created_at?: string
          gang_name?: string
          id?: string
          ingame_name?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["withdrawal_status"]
          ticket_ref?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "withdrawal_requests_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "player_public_usernames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "withdrawal_requests_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      hot_bets_v1: {
        Row: {
          bets_count: number | null
          last_bet_at: string | null
          match_id: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "bet_selections_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: false
            referencedRelation: "matches"
            referencedColumns: ["id"]
          },
        ]
      }
      player_public_usernames: {
        Row: {
          id: string | null
          username: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string | null
          username?: string | null
        }
        Update: {
          id?: string | null
          username?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      _casino_settle: {
        Args: {
          _detail: Json
          _game: string
          _outcome: string
          _payout: number
          _stake: number
          _user: string
        }
        Returns: Json
      }
      _settle_lottery_draw: {
        Args: { _draw_id: string; _winning: number[] }
        Returns: Json
      }
      admin_adjust_xp: {
        Args: { _delta: number; _reason?: string; _user_id: string }
        Returns: Json
      }
      admin_award_achievement: {
        Args: {
          _code: string
          _description?: string
          _icon?: string
          _title: string
          _user_id: string
        }
        Returns: undefined
      }
      admin_broadcast: {
        Args: {
          _body: string
          _link?: string
          _segment?: string
          _title: string
        }
        Returns: number
      }
      admin_clear_leaderboard: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      admin_delete_bet: {
        Args: { _bet_id: string; _reason?: string; _refund?: boolean }
        Returns: undefined
      }
      admin_exposure_per_match: {
        Args: Record<PropertyKey, never>
        Returns: {
          bets_count: number
          exposure: number
          match_id: string
          match_name: string
          stake_total: number
        }[]
      }
      admin_kick_user: {
        Args: { _reason?: string; _user_id: string }
        Returns: undefined
      }
      admin_list_users_with_kyc: {
        Args: Record<PropertyKey, never>
        Returns: {
          avatar_url: string
          created_at: string
          discord_full_name: string
          discord_username: string
          email: string
          email_confirmed: boolean
          full_name: string
          gang_name: string
          gang_type: string
          id: string
          is_banned: boolean
          is_muted: boolean
          is_restricted: boolean
          phone: string
          token_balance: number
          total_bets: number
          vip_tier: string
          xp: number
        }[]
      }
      admin_lock_virtual_round: {
        Args: { _match_id: string }
        Returns: undefined
      }
      admin_log_action: {
        Args: {
          _action: string
          _metadata?: Json
          _target_id?: string
          _target_type?: string
        }
        Returns: undefined
      }
      admin_pnl_summary: { Args: { _days?: number }; Returns: Json }
      admin_refund_bet: {
        Args: { _bet_id: string; _reason?: string }
        Returns: undefined
      }
      admin_resolve_virtual_round: {
        Args: {
          _away_score?: number
          _first_blood_team_id?: string
          _home_score?: number
          _match_id: string
        }
        Returns: Json
      }
      admin_review_virtual_payout: {
        Args: { _approve: boolean; _id: string; _reason?: string }
        Returns: undefined
      }
      admin_risk_summary: { Args: Record<PropertyKey, never>; Returns: Json }
      admin_send_gift: {
        Args: { _amount: number; _message?: string; _user_id: string }
        Returns: Json
      }
      admin_set_virtual_cycle: { Args: { _running: boolean }; Returns: Json }
      admin_suspend_bet: {
        Args: { _bet_id: string; _reason?: string }
        Returns: undefined
      }
      admin_task_tier_stats: {
        Args: Record<PropertyKey, never>
        Returns: {
          completed: number
          in_progress: number
          tier_id: string
        }[]
      }
      admin_toggle_match_void: {
        Args: { _match_id: string; _reason?: string; _void: boolean }
        Returns: undefined
      }
      admin_toggle_selection_void: {
        Args: { _bet_id: string; _selection_id: string; _void: boolean }
        Returns: undefined
      }
      admin_unsuspend_bet: { Args: { _bet_id: string }; Returns: undefined }
      admin_void_bet: {
        Args: { _bet_id: string; _reason?: string; _refund?: boolean }
        Returns: undefined
      }
      answer_trivia: {
        Args: { _question_id: string; _selected_index: number }
        Returns: Json
      }
      apply_referral_code: { Args: { _code: string }; Returns: Json }
      approve_promo_request: {
        Args: { _id: string; _note?: string }
        Returns: undefined
      }
      auto_draw_due_lotteries: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      cancel_championship_bet: { Args: { p_tournament: string }; Returns: Json }
      champ_gen_event: {
        Args: { p_match_id: string; p_minute: number; p_sport: string }
        Returns: undefined
      }
      championship_autostart: {
        Args: { p_tournament: string }
        Returns: undefined
      }
      championship_bootstrap_if_needed: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      championship_start: { Args: { p_tournament: string }; Returns: Json }
      championship_tick: { Args: Record<PropertyKey, never>; Returns: Json }
      claim_challenge: { Args: { _progress_id: string }; Returns: Json }
      claim_daily_login: { Args: Record<PropertyKey, never>; Returns: Json }
      claim_gift: { Args: { _gift_id: string }; Returns: Json }
      claim_virtual_payout: { Args: { _id: string }; Returns: Json }
      create_withdrawal_request: {
        Args: {
          _amount: number
          _gang: string
          _ingame: string
          _ticket?: string
        }
        Returns: string
      }
      credit_championship_payouts: {
        Args: { p_tournament: string }
        Returns: undefined
      }
      decline_promo_request: {
        Args: { _id: string; _note?: string }
        Returns: undefined
      }
      delete_players_bulk: { Args: { p_ids: string[] }; Returns: Json }
      delete_teams_bulk: { Args: { p_ids: string[] }; Returns: Json }
      dismiss_survey: { Args: { _survey_id: string }; Returns: Json }
      display_name_for: { Args: { _uid: string }; Returns: string }
      draw_lottery: {
        Args: { _draw_id: string; _winning_number?: number }
        Returns: Json
      }
      ensure_wager_wallet: { Args: { _uid: string }; Returns: string }
      gang_directory: {
        Args: Record<PropertyKey, never>
        Returns: {
          members: number
          name: string
          sample: string[]
          tokens: number
          type: string
        }[]
      }
      gen_match_public_id: { Args: Record<PropertyKey, never>; Returns: string }
      gen_special_id: { Args: Record<PropertyKey, never>; Returns: string }
      gen_wager_public_id: { Args: Record<PropertyKey, never>; Returns: string }
      get_display_roles: { Args: { _user_id: string }; Returns: string[] }
      get_opponent_profile: {
        Args: { _id: string }
        Returns: {
          avatar_url: string
          discord_username: string
          email: string
          full_name: string
          id: string
          special_id: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      house_manual_adjust: {
        Args: { _amount: number; _reason: string }
        Returns: undefined
      }
      house_set_paused: {
        Args: { _paused: boolean; _reason?: string }
        Returns: undefined
      }
      is_admin: { Args: { _user_id: string }; Returns: boolean }
      lucky_wheel_register_display: {
        Args: { _campaign_id: string }
        Returns: Json
      }
      lucky_wheel_spin: { Args: { _campaign_id: string }; Returns: Json }
      notify_admins: {
        Args: { _body: string; _link?: string; _title: string }
        Returns: undefined
      }
      p2p_accept_wager: {
        Args: { _wager_id: string }
        Returns: {
          activated_at: string | null
          admin_notes: string | null
          agreement: string | null
          bet_type: string
          category: string
          challenger_id: string
          created_at: string
          event_label: string | null
          expires_at: string | null
          final_score_away: number | null
          final_score_home: number | null
          funded_at: string | null
          id: string
          is_draw: boolean
          is_locked: boolean
          live_at: string | null
          loser_id: string | null
          match_id: string | null
          match_starts_at: string | null
          opponent_id: string
          platform_fee_pct: number
          prize_paid: number | null
          public_id: string
          settled_at: string | null
          settlement_notes: string | null
          stake: number
          status: Database["public"]["Enums"]["wager_status"]
          total_pot: number
          updated_at: string
          winner_id: string | null
        }
        SetofOptions: {
          from: "*"
          to: "wagers"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      p2p_admin_terminate: {
        Args: { _reason: string; _refund?: boolean; _wager_id: string }
        Returns: {
          activated_at: string | null
          admin_notes: string | null
          agreement: string | null
          bet_type: string
          category: string
          challenger_id: string
          created_at: string
          event_label: string | null
          expires_at: string | null
          final_score_away: number | null
          final_score_home: number | null
          funded_at: string | null
          id: string
          is_draw: boolean
          is_locked: boolean
          live_at: string | null
          loser_id: string | null
          match_id: string | null
          match_starts_at: string | null
          opponent_id: string
          platform_fee_pct: number
          prize_paid: number | null
          public_id: string
          settled_at: string | null
          settlement_notes: string | null
          stake: number
          status: Database["public"]["Enums"]["wager_status"]
          total_pot: number
          updated_at: string
          winner_id: string | null
        }
        SetofOptions: {
          from: "*"
          to: "wagers"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      p2p_refund_wager: {
        Args: { _reason?: string; _wager_id: string }
        Returns: {
          activated_at: string | null
          admin_notes: string | null
          agreement: string | null
          bet_type: string
          category: string
          challenger_id: string
          created_at: string
          event_label: string | null
          expires_at: string | null
          final_score_away: number | null
          final_score_home: number | null
          funded_at: string | null
          id: string
          is_draw: boolean
          is_locked: boolean
          live_at: string | null
          loser_id: string | null
          match_id: string | null
          match_starts_at: string | null
          opponent_id: string
          platform_fee_pct: number
          prize_paid: number | null
          public_id: string
          settled_at: string | null
          settlement_notes: string | null
          stake: number
          status: Database["public"]["Enums"]["wager_status"]
          total_pot: number
          updated_at: string
          winner_id: string | null
        }
        SetofOptions: {
          from: "*"
          to: "wagers"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      p2p_reject_wager: {
        Args: { _reason?: string; _wager_id: string }
        Returns: {
          activated_at: string | null
          admin_notes: string | null
          agreement: string | null
          bet_type: string
          category: string
          challenger_id: string
          created_at: string
          event_label: string | null
          expires_at: string | null
          final_score_away: number | null
          final_score_home: number | null
          funded_at: string | null
          id: string
          is_draw: boolean
          is_locked: boolean
          live_at: string | null
          loser_id: string | null
          match_id: string | null
          match_starts_at: string | null
          opponent_id: string
          platform_fee_pct: number
          prize_paid: number | null
          public_id: string
          settled_at: string | null
          settlement_notes: string | null
          stake: number
          status: Database["public"]["Enums"]["wager_status"]
          total_pot: number
          updated_at: string
          winner_id: string | null
        }
        SetofOptions: {
          from: "*"
          to: "wagers"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      p2p_request_termination: {
        Args: { _reason: string; _wager_id: string }
        Returns: {
          admin_id: string | null
          admin_notes: string | null
          admin_status: string
          created_at: string
          id: string
          opponent_response: string | null
          opponent_response_at: string | null
          reason: string | null
          requested_by: string
          wager_id: string
        }
        SetofOptions: {
          from: "*"
          to: "wager_termination_reqs"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      p2p_settle_wager: {
        Args: {
          _final_away?: number
          _final_home?: number
          _is_draw?: boolean
          _notes?: string
          _wager_id: string
          _winner_id: string
        }
        Returns: {
          activated_at: string | null
          admin_notes: string | null
          agreement: string | null
          bet_type: string
          category: string
          challenger_id: string
          created_at: string
          event_label: string | null
          expires_at: string | null
          final_score_away: number | null
          final_score_home: number | null
          funded_at: string | null
          id: string
          is_draw: boolean
          is_locked: boolean
          live_at: string | null
          loser_id: string | null
          match_id: string | null
          match_starts_at: string | null
          opponent_id: string
          platform_fee_pct: number
          prize_paid: number | null
          public_id: string
          settled_at: string | null
          settlement_notes: string | null
          stake: number
          status: Database["public"]["Enums"]["wager_status"]
          total_pot: number
          updated_at: string
          winner_id: string | null
        }
        SetofOptions: {
          from: "*"
          to: "wagers"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      p2p_verify_payment: {
        Args: { _payment_id: string }
        Returns: {
          activated_at: string | null
          admin_notes: string | null
          agreement: string | null
          bet_type: string
          category: string
          challenger_id: string
          created_at: string
          event_label: string | null
          expires_at: string | null
          final_score_away: number | null
          final_score_home: number | null
          funded_at: string | null
          id: string
          is_draw: boolean
          is_locked: boolean
          live_at: string | null
          loser_id: string | null
          match_id: string | null
          match_starts_at: string | null
          opponent_id: string
          platform_fee_pct: number
          prize_paid: number | null
          public_id: string
          settled_at: string | null
          settlement_notes: string | null
          stake: number
          status: Database["public"]["Enums"]["wager_status"]
          total_pot: number
          updated_at: string
          winner_id: string | null
        }
        SetofOptions: {
          from: "*"
          to: "wagers"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      place_championship_bet: {
        Args: {
          p_kind: string
          p_match: string
          p_odds: number
          p_stage: string
          p_stake: number
          p_team: string
          p_tournament: string
        }
        Returns: string
      }
      place_lottery_ticket: {
        Args: { _draw_id: string; _number: number; _stake: number }
        Returns: Json
      }
      place_lottery_ticket_multi: {
        Args: { _draw_id: string; _numbers: number[]; _stake: number }
        Returns: Json
      }
      place_real_ticket: {
        Args: { _selections: Json; _stake: number }
        Returns: Json
      }
      place_virtual_ticket: {
        Args: { _selections: Json; _stake: number }
        Returns: Json
      }
      play_coinflip: {
        Args: { _choice: string; _stake: number }
        Returns: Json
      }
      play_scratch: { Args: Record<PropertyKey, never>; Returns: Json }
      play_wheel: { Args: { _stake: number }; Returns: Json }
      prune_dead_push_subscriptions: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      public_display_roles: {
        Args: { _ids: string[] }
        Returns: {
          roles: string[]
          user_id: string
        }[]
      }
      public_profiles: {
        Args: { _ids?: string[] }
        Returns: {
          avatar_url: string
          country: string
          full_name: string
          gang_name: string
          gang_type: string
          id: string
          ingame_name: string
          longest_streak: number
          profile_title: string
          streak_days: number
          vip_tier: string
          xp: number
        }[]
      }
      recalc_vip_tier: { Args: { _user_id: string }; Returns: string }
      recalculate_open_bet_totals: {
        Args: { _bet_id: string }
        Returns: undefined
      }
      redeem_promo_code: { Args: { _code: string }; Returns: Json }
      redeem_referral_code: { Args: { _code: string }; Returns: Json }
      redeem_shop_item: { Args: { _item_id: string }; Returns: Json }
      refund_shop_redemption: { Args: { _id: string }; Returns: Json }
      resettle_won_bets: { Args: Record<PropertyKey, never>; Returns: number }
      resolve_auto_championship: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      resolve_open_bets: { Args: Record<PropertyKey, never>; Returns: number }
      resolve_special_id: {
        Args: { _special_id: string }
        Returns: {
          full_name: string
          id: string
          special_id: string
        }[]
      }
      resolve_virtual_round: {
        Args: {
          _away_score?: number
          _first_blood_team_id?: string
          _home_score?: number
          _match_id: string
        }
        Returns: Json
      }
      review_gang_emblem: {
        Args: { _approve: boolean; _id: string; _note?: string }
        Returns: undefined
      }
      review_withdrawal_request: {
        Args: { _approve: boolean; _id: string; _note?: string }
        Returns: undefined
      }
      run_suspicious_activity_scan: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      search_opponents: {
        Args: { _q: string }
        Returns: {
          avatar_url: string
          discord_username: string
          email: string
          full_name: string
          id: string
          special_id: string
        }[]
      }
      server_now: { Args: Record<PropertyKey, never>; Returns: string }
      set_tournament_result: {
        Args: {
          _dq_id?: string
          _match_id: string
          _outcome?: string
          _score_a: number
          _score_b: number
          _winner_id: string
        }
        Returns: Json
      }
      settle_pay_winning_bet: { Args: { _bet_id: string }; Returns: undefined }
      spin_wheel: { Args: Record<PropertyKey, never>; Returns: Json }
      start_user_virtual_round: {
        Args: {
          p_away: string
          p_home: string
          p_side: string
          p_stake: number
        }
        Returns: Json
      }
      submit_survey: {
        Args: { _answers: Json; _survey_id: string }
        Returns: Json
      }
      task_bump_metric: {
        Args: { _delta: number; _metric: string; _user_id: string }
        Returns: undefined
      }
      transfer_tokens: {
        Args: { _amount: number; _recipient_special_id: string }
        Returns: Json
      }
      user_cashout_bet: { Args: { _bet_id: string }; Returns: Json }
      user_claim_or_settle_virtual: { Args: { _bet_id: string }; Returns: Json }
      verify_xp_consistency: { Args: { _user_id?: string }; Returns: Json }
      virtual_score_for_match: {
        Args: { _match_id: string }
        Returns: {
          away_score: number
          first_blood_team_id: string
          home_score: number
        }[]
      }
      virtual_tick: { Args: Record<PropertyKey, never>; Returns: Json }
      virtual_wallet_admin_adjust: {
        Args: { _amount: number; _reason: string }
        Returns: undefined
      }
      virtual_wallet_credit: {
        Args: {
          _amount: number
          _bet_id: string
          _kind: string
          _match_id: string
          _reason: string
          _user_id: string
        }
        Returns: undefined
      }
      virtual_wallet_debit: {
        Args: {
          _amount: number
          _bet_id: string
          _kind: string
          _match_id: string
          _reason: string
          _user_id: string
        }
        Returns: undefined
      }
      wipe_all_tokens: { Args: Record<PropertyKey, never>; Returns: undefined }
    }
    Enums: {
      app_role:
        | "viewer"
        | "shooter"
        | "gang_leader"
        | "registered"
        | "moderator"
        | "admin"
        | "sponsor"
        | "support"
      bet_status:
        | "open"
        | "won"
        | "lost"
        | "cashed_out"
        | "void"
        | "suspended"
        | "refunded"
      chat_room: "general" | "gang" | "moderator"
      gang_type: "G" | "F" | "E"
      match_status: "scheduled" | "live" | "ended" | "cancelled"
      ticket_status: "open" | "pending" | "resolved" | "closed"
      token_request_status: "pending" | "approved" | "denied"
      wager_payment_status: "pending" | "verified" | "rejected"
      wager_status:
        | "pending_approval"
        | "awaiting_payment"
        | "awaiting_funding"
        | "funded"
        | "active"
        | "live"
        | "awaiting_settlement"
        | "settled"
        | "cancelled"
        | "refunded"
        | "disputed"
        | "terminated"
        | "rejected"
      wager_txn_kind:
        | "credit_funding"
        | "debit_stake_lock"
        | "credit_payout"
        | "credit_refund"
        | "debit_admin_adjust"
        | "credit_admin_adjust"
        | "debit_reverse_payout"
      withdrawal_status: "pending" | "approved" | "declined"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: [
        "viewer",
        "shooter",
        "gang_leader",
        "registered",
        "moderator",
        "admin",
        "sponsor",
        "support",
      ],
      bet_status: [
        "open",
        "won",
        "lost",
        "cashed_out",
        "void",
        "suspended",
        "refunded",
      ],
      chat_room: ["general", "gang", "moderator"],
      gang_type: ["G", "F", "E"],
      match_status: ["scheduled", "live", "ended", "cancelled"],
      ticket_status: ["open", "pending", "resolved", "closed"],
      token_request_status: ["pending", "approved", "denied"],
      wager_payment_status: ["pending", "verified", "rejected"],
      wager_status: [
        "pending_approval",
        "awaiting_payment",
        "awaiting_funding",
        "funded",
        "active",
        "live",
        "awaiting_settlement",
        "settled",
        "cancelled",
        "refunded",
        "disputed",
        "terminated",
        "rejected",
      ],
      wager_txn_kind: [
        "credit_funding",
        "debit_stake_lock",
        "credit_payout",
        "credit_refund",
        "debit_admin_adjust",
        "credit_admin_adjust",
        "debit_reverse_payout",
      ],
      withdrawal_status: ["pending", "approved", "declined"],
    },
  },
} as const
