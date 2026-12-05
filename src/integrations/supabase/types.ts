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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      challenge_applications: {
        Row: {
          admin_notified_at: string | null
          crazy_thing: string
          created_at: string
          current_work: string
          email: string | null
          full_name: string
          grade: string
          id: string
          linkedin_url: string
          money_plan: string | null
          on_camera: string
          phone: string | null
          school: string
          status: string
          updated_at: string
          user_id: string
          why_deserve: string
        }
        ComputedFields: never
        Insert: {
          admin_notified_at?: string | null
          crazy_thing: string
          created_at?: string
          current_work: string
          email?: string | null
          full_name: string
          grade: string
          id?: string
          linkedin_url: string
          money_plan?: string | null
          on_camera: string
          phone?: string | null
          school: string
          status?: string
          updated_at?: string
          user_id: string
          why_deserve: string
        }
        Update: {
          admin_notified_at?: string | null
          crazy_thing?: string
          created_at?: string
          current_work?: string
          email?: string | null
          full_name?: string
          grade?: string
          id?: string
          linkedin_url?: string
          money_plan?: string | null
          on_camera?: string
          phone?: string | null
          school?: string
          status?: string
          updated_at?: string
          user_id?: string
          why_deserve?: string
        }
        Relationships: []
      }
      community_notifications: {
        Row: {
          actor_id: string
          attempts: number
          connection_id: string
          created_at: string
          error: string | null
          id: string
          kind: string
          provider_id: string | null
          recipient_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          actor_id: string
          attempts?: number
          connection_id: string
          created_at?: string
          error?: string | null
          id?: string
          kind: string
          provider_id?: string | null
          recipient_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          actor_id?: string
          attempts?: number
          connection_id?: string
          created_at?: string
          error?: string | null
          id?: string
          kind?: string
          provider_id?: string | null
          recipient_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "community_notifications_connection_id_fkey"
            columns: ["connection_id"]
            isOneToOne: false
            referencedRelation: "member_connections"
            referencedColumns: ["id"]
          },
        ]
      }
      community_reports: {
        Row: {
          created_at: string
          id: string
          reason: string
          reporter_id: string
          resolved_at: string | null
          status: string
          target_id: string
          target_type: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          reason: string
          reporter_id: string
          resolved_at?: string | null
          status?: string
          target_id: string
          target_type: string
        }
        Update: {
          created_at?: string
          id?: string
          reason?: string
          reporter_id?: string
          resolved_at?: string | null
          status?: string
          target_id?: string
          target_type?: string
        }
        Relationships: []
      }
      dali_applications: {
        Row: {
          answers: NonNullable<Json>
          company_name: string
          created_at: string
          email: string
          full_name: string
          id: string
          mailing_list_consent: boolean
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answers: NonNullable<Json>
          company_name: string
          created_at?: string
          email: string
          full_name: string
          id?: string
          mailing_list_consent?: boolean
          user_id: string
        }
        Update: {
          answers?: NonNullable<Json>
          company_name?: string
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          mailing_list_consent?: boolean
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "dali_applications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      event_photos: {
        Row: {
          caption: string
          created_at: string
          id: string
          sort_order: number
          src: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          caption?: string
          created_at?: string
          id?: string
          sort_order?: number
          src: string
          updated_at?: string
        }
        Update: {
          caption?: string
          created_at?: string
          id?: string
          sort_order?: number
          src?: string
          updated_at?: string
        }
        Relationships: []
      }
      events: {
        Row: {
          archive_number: number | null
          attendance_label: string | null
          body: string | null
          city: string
          cover_caption: string | null
          cover_display: string
          cover_url: string | null
          created_at: string
          date_label: string
          detail_image_url: string | null
          id: string
          image_alt: string | null
          slug: string | null
          sort_order: number
          status: string
          summary: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archive_number?: number | null
          attendance_label?: string | null
          body?: string | null
          city?: string
          cover_caption?: string | null
          cover_display?: string
          cover_url?: string | null
          created_at?: string
          date_label?: string
          detail_image_url?: string | null
          id?: string
          image_alt?: string | null
          slug?: string | null
          sort_order?: number
          status?: string
          summary?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          archive_number?: number | null
          attendance_label?: string | null
          body?: string | null
          city?: string
          cover_caption?: string | null
          cover_display?: string
          cover_url?: string | null
          created_at?: string
          date_label?: string
          detail_image_url?: string | null
          id?: string
          image_alt?: string | null
          slug?: string | null
          sort_order?: number
          status?: string
          summary?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      factories: {
        Row: {
          category: string
          contact: string
          created_at: string
          id: string
          location: string
          moq: string
          name: string
          notes: string
          sample_time: string
          sort_order: number
          updated_at: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string
          contact?: string
          created_at?: string
          id?: string
          location?: string
          moq?: string
          name: string
          notes?: string
          sample_time?: string
          sort_order?: number
          updated_at?: string
          website?: string | null
        }
        Update: {
          category?: string
          contact?: string
          created_at?: string
          id?: string
          location?: string
          moq?: string
          name?: string
          notes?: string
          sample_time?: string
          sort_order?: number
          updated_at?: string
          website?: string | null
        }
        Relationships: []
      }
      family_businesses: {
        Row: {
          category: string
          created_at: string
          description: string | null
          id: string
          location: string | null
          name: string
          owner_name: string | null
          updated_at: string
          user_id: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          location?: string | null
          name: string
          owner_name?: string | null
          updated_at?: string
          user_id: string
          website?: string | null
        }
        Update: {
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          location?: string | null
          name?: string
          owner_name?: string | null
          updated_at?: string
          user_id?: string
          website?: string | null
        }
        Relationships: []
      }
      guests: {
        Row: {
          avatar_url: string | null
          bio: string | null
          created_at: string
          date_label: string
          event: string
          id: string
          is_published: boolean
          name: string
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          date_label?: string
          event?: string
          id?: string
          is_published?: boolean
          name?: string
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          date_label?: string
          event?: string
          id?: string
          is_published?: boolean
          name?: string
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      hacker_house_applications: {
        Row: {
          answers: NonNullable<Json>
          company_name: string
          created_at: string
          email: string
          full_name: string
          id: string
          mailing_list_consent: boolean
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answers: NonNullable<Json>
          company_name: string
          created_at?: string
          email: string
          full_name: string
          id?: string
          mailing_list_consent?: boolean
          user_id: string
        }
        Update: {
          answers?: NonNullable<Json>
          company_name?: string
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          mailing_list_consent?: boolean
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "hacker_house_applications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      invitation_code_redemptions: {
        Row: {
          id: string
          invitation_code_id: string
          redeemed_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          invitation_code_id: string
          redeemed_at?: string
          user_id: string
        }
        Update: {
          id?: string
          invitation_code_id?: string
          redeemed_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "invitation_code_redemptions_invitation_code_id_fkey"
            columns: ["invitation_code_id"]
            isOneToOne: false
            referencedRelation: "invitation_codes"
            referencedColumns: ["id"]
          },
        ]
      }
      invitation_codes: {
        Row: {
          active: boolean
          code_hash: string
          created_at: string
          created_by: string | null
          expires_at: string | null
          id: string
          label: string
          max_redemptions: number | null
          redemption_count: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          code_hash: string
          created_at?: string
          created_by?: string | null
          expires_at?: string | null
          id?: string
          label: string
          max_redemptions?: number | null
          redemption_count?: number
          updated_at?: string
        }
        Update: {
          active?: boolean
          code_hash?: string
          created_at?: string
          created_by?: string | null
          expires_at?: string | null
          id?: string
          label?: string
          max_redemptions?: number | null
          redemption_count?: number
          updated_at?: string
        }
        Relationships: []
      }
      member_blocks: {
        Row: {
          blocked_id: string
          blocker_id: string
          created_at: string
        }
        ComputedFields: never
        Insert: {
          blocked_id: string
          blocker_id: string
          created_at?: string
        }
        Update: {
          blocked_id?: string
          blocker_id?: string
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "member_blocks_blocked_id_fkey"
            columns: ["blocked_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "member_blocks_blocker_id_fkey"
            columns: ["blocker_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      member_connections: {
        Row: {
          created_at: string
          id: string
          reason: string
          recipient_id: string
          sender_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          reason: string
          recipient_id: string
          sender_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          reason?: string
          recipient_id?: string
          sender_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "member_connections_recipient_id_fkey"
            columns: ["recipient_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "member_connections_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      member_contact_reveal_events: {
        Row: {
          profile_id: string
          requester_id: string
          revealed_at: string
          revealed_on: string
        }
        ComputedFields: never
        Insert: {
          profile_id: string
          requester_id: string
          revealed_at?: string
          revealed_on?: string
        }
        Update: {
          profile_id?: string
          requester_id?: string
          revealed_at?: string
          revealed_on?: string
        }
        Relationships: [
          {
            foreignKeyName: "member_contact_reveal_events_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      member_embedding_jobs: {
        Row: {
          attempts: number
          last_error: string | null
          profile_id: string
          queued_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          last_error?: string | null
          profile_id: string
          queued_at?: string
        }
        Update: {
          attempts?: number
          last_error?: string | null
          profile_id?: string
          queued_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "member_embedding_jobs_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      member_private_contacts: {
        Row: {
          created_at: string
          email: string
          profile_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          profile_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string
          profile_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "member_private_contacts_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      member_welcome_emails: {
        Row: {
          email: string
          resend_id: string | null
          sent_at: string
        }
        ComputedFields: never
        Insert: {
          email: string
          resend_id?: string | null
          sent_at?: string
        }
        Update: {
          email?: string
          resend_id?: string | null
          sent_at?: string
        }
        Relationships: []
      }
      moderation_domains: {
        Row: {
          active: boolean
          category: string
          created_at: string
          domain: string
          id: string
          source: string
          source_url: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          category: string
          created_at?: string
          domain: string
          id?: string
          source: string
          source_url?: string | null
        }
        Update: {
          active?: boolean
          category?: string
          created_at?: string
          domain?: string
          id?: string
          source?: string
          source_url?: string | null
        }
        Relationships: []
      }
      moderation_events: {
        Row: {
          actor_id: string | null
          category: string
          content_hash: string
          created_at: string
          id: string
          source: string
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          category: string
          content_hash: string
          created_at?: string
          id?: string
          source: string
        }
        Update: {
          actor_id?: string | null
          category?: string
          content_hash?: string
          created_at?: string
          id?: string
          source?: string
        }
        Relationships: []
      }
      moderation_terms: {
        Row: {
          active: boolean
          category: string
          created_at: string
          created_by: string | null
          effect: string
          id: string
          language: string
          match_mode: string
          severity: number
          source: string
          source_url: string | null
          term: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          category: string
          created_at?: string
          created_by?: string | null
          effect?: string
          id?: string
          language: string
          match_mode?: string
          severity?: number
          source?: string
          source_url?: string | null
          term: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          category?: string
          created_at?: string
          created_by?: string | null
          effect?: string
          id?: string
          language?: string
          match_mode?: string
          severity?: number
          source?: string
          source_url?: string | null
          term?: string
          updated_at?: string
        }
        Relationships: []
      }
      nfc_tag_events: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          details: NonNullable<Json>
          id: number
          member_id: string | null
          tag_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          id?: never
          member_id?: string | null
          tag_id: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          id?: never
          member_id?: string | null
          tag_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "nfc_tag_events_tag_id_fkey"
            columns: ["tag_id"]
            isOneToOne: false
            referencedRelation: "nfc_tags"
            referencedColumns: ["id"]
          },
        ]
      }
      nfc_tags: {
        Row: {
          batch_id: string
          claimable_until: string | null
          claimed_at: string | null
          created_at: string
          created_by: string | null
          disabled_at: string | null
          id: string
          serial_no: string
          status: string
          token_hash: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          batch_id: string
          claimable_until?: string | null
          claimed_at?: string | null
          created_at?: string
          created_by?: string | null
          disabled_at?: string | null
          id?: string
          serial_no: string
          status?: string
          token_hash: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          batch_id?: string
          claimable_until?: string | null
          claimed_at?: string | null
          created_at?: string
          created_by?: string | null
          disabled_at?: string | null
          id?: string
          serial_no?: string
          status?: string
          token_hash?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      partners: {
        Row: {
          blurb: string
          created_at: string
          id: string
          is_published: boolean
          logo_url: string | null
          name: string
          sort_order: number
          tier: string
          updated_at: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          blurb?: string
          created_at?: string
          id?: string
          is_published?: boolean
          logo_url?: string | null
          name: string
          sort_order?: number
          tier?: string
          updated_at?: string
          url?: string | null
        }
        Update: {
          blurb?: string
          created_at?: string
          id?: string
          is_published?: boolean
          logo_url?: string | null
          name?: string
          sort_order?: number
          tier?: string
          updated_at?: string
          url?: string | null
        }
        Relationships: []
      }
      profile_search_documents: {
        Row: {
          embedded_at: string | null
          embedding: string | null
          profile_id: string
          search_text: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          embedded_at?: string | null
          embedding?: string | null
          profile_id: string
          search_text: string
          updated_at?: string
        }
        Update: {
          embedded_at?: string | null
          embedding?: string | null
          profile_id?: string
          search_text?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "profile_search_documents_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          about: string | null
          avatar_url: string | null
          contact_email_mask: string | null
          conversation_topics: string | null
          created_at: string
          full_name: string | null
          home_featured: boolean
          home_featured_order: number
          id: string
          is_member: boolean
          linkedin_url: string | null
          member_no: number | null
          onboarded: boolean
          position: string | null
          school: string | null
          startup: string | null
          tags: string[]
          updated_at: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          about?: string | null
          avatar_url?: string | null
          contact_email_mask?: string | null
          conversation_topics?: string | null
          created_at?: string
          full_name?: string | null
          home_featured?: boolean
          home_featured_order?: number
          id: string
          is_member?: boolean
          linkedin_url?: string | null
          member_no?: number | null
          onboarded?: boolean
          position?: string | null
          school?: string | null
          startup?: string | null
          tags?: string[]
          updated_at?: string
          website?: string | null
        }
        Update: {
          about?: string | null
          avatar_url?: string | null
          contact_email_mask?: string | null
          conversation_topics?: string | null
          created_at?: string
          full_name?: string | null
          home_featured?: boolean
          home_featured_order?: number
          id?: string
          is_member?: boolean
          linkedin_url?: string | null
          member_no?: number | null
          onboarded?: boolean
          position?: string | null
          school?: string | null
          startup?: string | null
          tags?: string[]
          updated_at?: string
          website?: string | null
        }
        Relationships: []
      }
      qa_answers: {
        Row: {
          body: string
          created_at: string
          deleted_at: string | null
          deleted_by: string | null
          guest_id: string | null
          id: string
          published_by: string
          question_id: string
          responder_avatar_url: string | null
          responder_name: string
          responder_title: string | null
          responder_type: string
          status: string
          updated_at: string
          version: number
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          deleted_at?: string | null
          deleted_by?: string | null
          guest_id?: string | null
          id?: string
          published_by: string
          question_id: string
          responder_avatar_url?: string | null
          responder_name: string
          responder_title?: string | null
          responder_type: string
          status?: string
          updated_at?: string
          version?: number
        }
        Update: {
          body?: string
          created_at?: string
          deleted_at?: string | null
          deleted_by?: string | null
          guest_id?: string | null
          id?: string
          published_by?: string
          question_id?: string
          responder_avatar_url?: string | null
          responder_name?: string
          responder_title?: string | null
          responder_type?: string
          status?: string
          updated_at?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "qa_answers_guest_id_fkey"
            columns: ["guest_id"]
            isOneToOne: false
            referencedRelation: "guests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "qa_answers_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "qa_questions"
            referencedColumns: ["id"]
          },
        ]
      }
      qa_approvals: {
        Row: {
          answer_body: string
          answer_id: string
          created_at: string
          decided_at: string | null
          expires_at: string
          guest_name: string
          guest_title: string | null
          id: string
          status: string
          token_hash: string
          version: number
        }
        ComputedFields: never
        Insert: {
          answer_body: string
          answer_id: string
          created_at?: string
          decided_at?: string | null
          expires_at?: string
          guest_name: string
          guest_title?: string | null
          id?: string
          status?: string
          token_hash: string
          version: number
        }
        Update: {
          answer_body?: string
          answer_id?: string
          created_at?: string
          decided_at?: string | null
          expires_at?: string
          guest_name?: string
          guest_title?: string | null
          id?: string
          status?: string
          token_hash?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "qa_approvals_answer_id_fkey"
            columns: ["answer_id"]
            isOneToOne: false
            referencedRelation: "qa_answers"
            referencedColumns: ["id"]
          },
        ]
      }
      qa_questions: {
        Row: {
          author_id: string
          body: string
          created_at: string
          deleted_at: string | null
          deleted_by: string | null
          id: string
          moderation_state: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_id: string
          body: string
          created_at?: string
          deleted_at?: string | null
          deleted_by?: string | null
          id?: string
          moderation_state?: string
          status?: string
          updated_at?: string
        }
        Update: {
          author_id?: string
          body?: string
          created_at?: string
          deleted_at?: string | null
          deleted_by?: string | null
          id?: string
          moderation_state?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      qa_replies: {
        Row: {
          author_id: string
          author_name: string
          body: string
          created_at: string
          id: string
          question_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_id: string
          author_name?: string
          body: string
          created_at?: string
          id?: string
          question_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          author_id?: string
          author_name?: string
          body?: string
          created_at?: string
          id?: string
          question_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "qa_replies_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "qa_questions"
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
          role: Database["public"]["Enums"]["app_role"]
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
      waitlist_entries: {
        Row: {
          admin_note: string | null
          admin_notification_error: string | null
          admin_notification_id: string | null
          admin_notification_status: string
          admin_notified_at: string | null
          created_at: string
          decision_notification_error: string | null
          decision_notification_id: string | null
          decision_notification_status: string
          decision_notified_at: string | null
          decision_notified_for: string | null
          email: string
          full_name: string
          id: string
          linkedin_url: string | null
          position: string | null
          reason: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          school: string | null
          startup: string | null
          status: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          admin_note?: string | null
          admin_notification_error?: string | null
          admin_notification_id?: string | null
          admin_notification_status?: string
          admin_notified_at?: string | null
          created_at?: string
          decision_notification_error?: string | null
          decision_notification_id?: string | null
          decision_notification_status?: string
          decision_notified_at?: string | null
          decision_notified_for?: string | null
          email: string
          full_name: string
          id?: string
          linkedin_url?: string | null
          position?: string | null
          reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          school?: string | null
          startup?: string | null
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          admin_note?: string | null
          admin_notification_error?: string | null
          admin_notification_id?: string | null
          admin_notification_status?: string
          admin_notified_at?: string | null
          created_at?: string
          decision_notification_error?: string | null
          decision_notification_id?: string | null
          decision_notification_status?: string
          decision_notified_at?: string | null
          decision_notified_for?: string | null
          email?: string
          full_name?: string
          id?: string
          linkedin_url?: string | null
          position?: string | null
          reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          school?: string | null
          startup?: string | null
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_create_nfc_batch: {
        Args: { _batch_id: string; _count: number }
        Returns: {
          serial_no: string
          token: string
          url_path: string
        }[]
      }
      admin_delete_nfc_test_batch: {
        Args: { _batch_id: string }
        Returns: number
      }
      admin_disable_nfc_tag: { Args: { _tag_id: string }; Returns: boolean }
      admin_list_nfc_tags: {
        Args: Record<PropertyKey, never>
        Returns: {
          batch_id: string
          claimable_until: string
          claimed_at: string
          created_at: string
          id: string
          member_name: string
          serial_no: string
          status: string
          user_id: string
        }[]
      }
      admin_list_qa_questions: {
        Args: Record<PropertyKey, never>
        Returns: {
          author_email: string
          author_id: string
          body: string
          created_at: string
          id: string
          moderation_state: string
          status: string
        }[]
      }
      admin_replace_moderation_domains: {
        Args: {
          _category: string
          _domains: string[]
          _source: string
          _source_url: string
        }
        Returns: number
      }
      admin_review_challenge_application: {
        Args: { _application_id: string; _decision: string }
        Returns: undefined
      }
      admin_review_waitlist: {
        Args: { _admin_note?: string; _entry_id: string; _status: string }
        Returns: {
          admin_note: string | null
          admin_notification_error: string | null
          admin_notification_id: string | null
          admin_notification_status: string
          admin_notified_at: string | null
          created_at: string
          decision_notification_error: string | null
          decision_notification_id: string | null
          decision_notification_status: string
          decision_notified_at: string | null
          decision_notified_for: string | null
          email: string
          full_name: string
          id: string
          linkedin_url: string | null
          position: string | null
          reason: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          school: string | null
          startup: string | null
          status: string
          updated_at: string
          user_id: string | null
        }
        SetofOptions: {
          from: "*"
          to: "waitlist_entries"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      admin_set_home_featured: {
        Args: { _featured: boolean; _order?: number; _profile_id: string }
        Returns: undefined
      }
      admin_set_nfc_batch_claimable: {
        Args: { _batch_id: string; _claimable: boolean; _minutes?: number }
        Returns: number
      }
      claim_nfc_tag: {
        Args: { _token: string }
        Returns: {
          member_id: string
          profile_ready: boolean
          state: string
        }[]
      }
      claim_waitlist_for_current_user: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_public_directory_counts: {
        Args: Record<PropertyKey, never>
        Returns: {
          family_businesses: number
          vetted_factories: number
        }[]
      }
      get_public_member_count: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      list_member_welcome_recipients: {
        Args: Record<PropertyKey, never>
        Returns: {
          email: string
        }[]
      }
      mask_member_email: { Args: { _email: string }; Returns: string }
      match_member_profiles: {
        Args: {
          match_count?: number
          query_embedding: string
          query_text: string
        }
        Returns: {
          profile_id: string
          score: number
        }[]
      }
      redeem_invitation_code: { Args: { _code: string }; Returns: boolean }
      remove_qa_reply: { Args: { _id: string }; Returns: undefined }
      resolve_nfc_tag: {
        Args: { _token: string }
        Returns: {
          member_id: string
          member_no: number
          profile_ready: boolean
          state: string
        }[]
      }
      reveal_member_contact_email: {
        Args: { _profile_id: string }
        Returns: string
      }
      room_blocked: { Args: { _a: string; _b: string }; Returns: boolean }
      room_connections: {
        Args: { _action: string; _payload?: Json }
        Returns: Json
      }
      room_guest_approval: {
        Args: { _decision?: string; _token: string }
        Returns: Json
      }
      room_is_member: { Args: { _id: string }; Returns: boolean }
      room_moderation_admin: {
        Args: { _action: string; _payload?: Json }
        Returns: Json
      }
      room_qa_admin: {
        Args: { _action: string; _payload?: Json }
        Returns: Json
      }
      room_report: {
        Args: { _id: string; _reason: string; _type: string }
        Returns: string
      }
      submit_challenge_application: {
        Args: {
          _crazy_thing: string
          _current_work: string
          _email: string
          _full_name: string
          _grade: string
          _linkedin_url: string
          _money_plan: string
          _on_camera: string
          _phone: string
          _school: string
          _why_deserve: string
        }
        Returns: {
          admin_notified_at: string | null
          crazy_thing: string
          created_at: string
          current_work: string
          email: string | null
          full_name: string
          grade: string
          id: string
          linkedin_url: string
          money_plan: string | null
          on_camera: string
          phone: string | null
          school: string
          status: string
          updated_at: string
          user_id: string
          why_deserve: string
        }
        SetofOptions: {
          from: "*"
          to: "challenge_applications"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      submit_member_application: {
        Args: {
          _full_name: string
          _linkedin_url: string
          _position: string
          _reason: string
          _school: string
          _startup: string
        }
        Returns: string
      }
      submit_waitlist: {
        Args: { _full_name: string }
        Returns: {
          admin_note: string | null
          admin_notification_error: string | null
          admin_notification_id: string | null
          admin_notification_status: string
          admin_notified_at: string | null
          created_at: string
          decision_notification_error: string | null
          decision_notification_id: string | null
          decision_notification_status: string
          decision_notified_at: string | null
          decision_notified_for: string | null
          email: string
          full_name: string
          id: string
          linkedin_url: string | null
          position: string | null
          reason: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          school: string | null
          startup: string | null
          status: string
          updated_at: string
          user_id: string | null
        }
        SetofOptions: {
          from: "*"
          to: "waitlist_entries"
          isOneToOne: true
          isSetofReturn: false
        }
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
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
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const
