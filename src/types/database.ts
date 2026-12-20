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
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      activities: {
        Row: {
          branch: string | null
          cost_clp: number
          created_at: string
          created_by: string | null
          description: string
          ends_at: string
          gear_template: NonNullable<Json>
          id: number
          is_camp: boolean
          is_featured: boolean
          location: string
          offline_pack_version: number
          organization_id: number
          rsvp_deadline: string | null
          scope: string
          starts_at: string
          title: string
          unit_id: number | null
        }
        ComputedFields: never
        Insert: {
          branch?: string | null
          cost_clp?: number
          created_at?: string
          created_by?: string | null
          description: string
          ends_at: string
          gear_template?: NonNullable<Json>
          id?: never
          is_camp?: boolean
          is_featured?: boolean
          location: string
          offline_pack_version?: number
          organization_id: number
          rsvp_deadline?: string | null
          scope: string
          starts_at: string
          title: string
          unit_id?: number | null
        }
        Update: {
          branch?: string | null
          cost_clp?: number
          created_at?: string
          created_by?: string | null
          description?: string
          ends_at?: string
          gear_template?: NonNullable<Json>
          id?: never
          is_camp?: boolean
          is_featured?: boolean
          location?: string
          offline_pack_version?: number
          organization_id?: number
          rsvp_deadline?: string | null
          scope?: string
          starts_at?: string
          title?: string
          unit_id?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "activities_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "activities_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "activities_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["id"]
          },
        ]
      }
      activity_participations: {
        Row: {
          activity_id: number
          attendance_marked_at: string | null
          attendance_marked_by: string | null
          attended: boolean
          guardian_auth_status: string
          guardian_authorized_at: string | null
          guardian_authorized_by: string | null
          id: number
          member_id: string
          rsvp_status: string
          rsvp_updated_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activity_id: number
          attendance_marked_at?: string | null
          attendance_marked_by?: string | null
          attended?: boolean
          guardian_auth_status?: string
          guardian_authorized_at?: string | null
          guardian_authorized_by?: string | null
          id?: never
          member_id: string
          rsvp_status?: string
          rsvp_updated_at?: string | null
          updated_at?: string
        }
        Update: {
          activity_id?: number
          attendance_marked_at?: string | null
          attendance_marked_by?: string | null
          attended?: boolean
          guardian_auth_status?: string
          guardian_authorized_at?: string | null
          guardian_authorized_by?: string | null
          id?: never
          member_id?: string
          rsvp_status?: string
          rsvp_updated_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "activity_participations_activity_id_fkey"
            columns: ["activity_id"]
            isOneToOne: false
            referencedRelation: "activities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "activity_participations_attendance_marked_by_fkey"
            columns: ["attendance_marked_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "activity_participations_guardian_authorized_by_fkey"
            columns: ["guardian_authorized_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "activity_participations_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      adult_training_records: {
        Row: {
          certificate_code: string | null
          completed_at: string | null
          course_name: string
          created_at: string
          expires_at: string | null
          id: number
          level: string
          member_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          certificate_code?: string | null
          completed_at?: string | null
          course_name: string
          created_at?: string
          expires_at?: string | null
          id?: never
          level: string
          member_id: string
          status?: string
        }
        Update: {
          certificate_code?: string | null
          completed_at?: string | null
          course_name?: string
          created_at?: string
          expires_at?: string | null
          id?: never
          level?: string
          member_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "adult_training_records_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      adventure_passport_entries: {
        Row: {
          created_at: string
          entry_type: string
          event_date: string
          id: number
          kilometers_hiked: number
          location: string | null
          member_id: string
          nights_camped: number
          notes: string | null
          service_hours: number
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          entry_type: string
          event_date: string
          id?: never
          kilometers_hiked?: number
          location?: string | null
          member_id: string
          nights_camped?: number
          notes?: string | null
          service_hours?: number
          title: string
        }
        Update: {
          created_at?: string
          entry_type?: string
          event_date?: string
          id?: never
          kilometers_hiked?: number
          location?: string | null
          member_id?: string
          nights_camped?: number
          notes?: string | null
          service_hours?: number
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "adventure_passport_entries_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      announcements: {
        Row: {
          body: string
          category: string
          created_by: string | null
          id: number
          organization_id: number
          published_at: string
          scope: string
          title: string
          unit_id: number | null
        }
        ComputedFields: never
        Insert: {
          body: string
          category?: string
          created_by?: string | null
          id?: never
          organization_id: number
          published_at?: string
          scope: string
          title: string
          unit_id?: number | null
        }
        Update: {
          body?: string
          category?: string
          created_by?: string | null
          id?: never
          organization_id?: number
          published_at?: string
          scope?: string
          title?: string
          unit_id?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "announcements_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "announcements_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "announcements_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["id"]
          },
        ]
      }
      family_links: {
        Row: {
          created_at: string
          guardian_id: string
          id: number
          relationship: string
          youth_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          guardian_id: string
          id?: never
          relationship?: string
          youth_id: string
        }
        Update: {
          created_at?: string
          guardian_id?: string
          id?: never
          relationship?: string
          youth_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "family_links_guardian_id_fkey"
            columns: ["guardian_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "family_links_youth_id_fkey"
            columns: ["youth_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      field_library_items: {
        Row: {
          branch_target: string
          category: string
          content: string
          created_at: string
          duration_minutes: number | null
          id: number
          offline_ready: boolean
          slug: string
          subtitle: string
          tags: string[]
          title: string
        }
        ComputedFields: never
        Insert: {
          branch_target?: string
          category: string
          content: string
          created_at?: string
          duration_minutes?: number | null
          id?: never
          offline_ready?: boolean
          slug: string
          subtitle: string
          tags?: string[]
          title: string
        }
        Update: {
          branch_target?: string
          category?: string
          content?: string
          created_at?: string
          duration_minutes?: number | null
          id?: never
          offline_ready?: boolean
          slug?: string
          subtitle?: string
          tags?: string[]
          title?: string
        }
        Relationships: []
      }
      gear_checklists: {
        Row: {
          activity_id: number
          id: number
          items: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          activity_id: number
          id?: never
          items?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          activity_id?: number
          id?: never
          items?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "gear_checklists_activity_id_fkey"
            columns: ["activity_id"]
            isOneToOne: false
            referencedRelation: "activities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gear_checklists_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      journal_entries: {
        Row: {
          activity_id: number | null
          created_at: string
          id: number
          mood: string | null
          reflection: string
          shared_with_leader: boolean
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          activity_id?: number | null
          created_at?: string
          id?: never
          mood?: string | null
          reflection: string
          shared_with_leader?: boolean
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          activity_id?: number | null
          created_at?: string
          id?: never
          mood?: string | null
          reflection?: string
          shared_with_leader?: boolean
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "journal_entries_activity_id_fkey"
            columns: ["activity_id"]
            isOneToOne: false
            referencedRelation: "activities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "journal_entries_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      major_event_registrations: {
        Row: {
          created_at: string
          documents_status: NonNullable<Json>
          id: number
          major_event_id: number
          member_id: string
          paid_clp: number
          patrol_delegation: string | null
          qr_token: string
          role_in_event: string
          status: string
          subcamp_name: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          documents_status?: NonNullable<Json>
          id?: never
          major_event_id: number
          member_id: string
          paid_clp?: number
          patrol_delegation?: string | null
          qr_token: string
          role_in_event?: string
          status?: string
          subcamp_name?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          documents_status?: NonNullable<Json>
          id?: never
          major_event_id?: number
          member_id?: string
          paid_clp?: number
          patrol_delegation?: string | null
          qr_token?: string
          role_in_event?: string
          status?: string
          subcamp_name?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "major_event_registrations_major_event_id_fkey"
            columns: ["major_event_id"]
            isOneToOne: false
            referencedRelation: "major_events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "major_event_registrations_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      major_events: {
        Row: {
          city: string
          country: string
          created_at: string
          delegation_name: string
          ends_on: string
          id: number
          itinerary: NonNullable<Json>
          name: string
          required_documents: NonNullable<Json>
          slug: string
          starts_on: string
          subtitle: string
          total_fee_clp: number
        }
        ComputedFields: never
        Insert: {
          city: string
          country: string
          created_at?: string
          delegation_name: string
          ends_on: string
          id?: never
          itinerary?: NonNullable<Json>
          name: string
          required_documents?: NonNullable<Json>
          slug: string
          starts_on: string
          subtitle: string
          total_fee_clp?: number
        }
        Update: {
          city?: string
          country?: string
          created_at?: string
          delegation_name?: string
          ends_on?: string
          id?: never
          itinerary?: NonNullable<Json>
          name?: string
          required_documents?: NonNullable<Json>
          slug?: string
          starts_on?: string
          subtitle?: string
          total_fee_clp?: number
        }
        Relationships: []
      }
      medical_access_logs: {
        Row: {
          accessed_at: string
          accessed_by: string
          id: number
          medical_record_id: number
          reason: string
        }
        ComputedFields: never
        Insert: {
          accessed_at?: string
          accessed_by: string
          id?: never
          medical_record_id: number
          reason: string
        }
        Update: {
          accessed_at?: string
          accessed_by?: string
          id?: never
          medical_record_id?: number
          reason?: string
        }
        Relationships: [
          {
            foreignKeyName: "medical_access_logs_accessed_by_fkey"
            columns: ["accessed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "medical_access_logs_medical_record_id_fkey"
            columns: ["medical_record_id"]
            isOneToOne: false
            referencedRelation: "medical_records"
            referencedColumns: ["id"]
          },
        ]
      }
      medical_records: {
        Row: {
          allergies: string
          blood_type: string | null
          dietary_notes: string
          emergency_contact_name: string
          emergency_contact_phone: string
          emergency_contact_relation: string
          health_insurance: string
          id: number
          medications: string
          member_id: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          allergies?: string
          blood_type?: string | null
          dietary_notes?: string
          emergency_contact_name: string
          emergency_contact_phone: string
          emergency_contact_relation?: string
          health_insurance?: string
          id?: never
          medications?: string
          member_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          allergies?: string
          blood_type?: string | null
          dietary_notes?: string
          emergency_contact_name?: string
          emergency_contact_phone?: string
          emergency_contact_relation?: string
          health_insurance?: string
          id?: never
          medications?: string
          member_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "medical_records_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "medical_records_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      member_roles: {
        Row: {
          granted_at: string
          id: number
          role: string
          scope_organization_id: number | null
          scope_unit_id: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          granted_at?: string
          id?: never
          role: string
          scope_organization_id?: number | null
          scope_unit_id?: number | null
          user_id: string
        }
        Update: {
          granted_at?: string
          id?: never
          role?: string
          scope_organization_id?: number | null
          scope_unit_id?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "member_roles_scope_organization_id_fkey"
            columns: ["scope_organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "member_roles_scope_unit_id_fkey"
            columns: ["scope_unit_id"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "member_roles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      membership_dues: {
        Row: {
          amount_clp: number
          concept: string
          created_at: string
          due_date: string
          id: number
          member_id: string
          organization_id: number
          paid_at: string | null
          period_label: string
          status: string
        }
        ComputedFields: never
        Insert: {
          amount_clp: number
          concept: string
          created_at?: string
          due_date: string
          id?: never
          member_id: string
          organization_id: number
          paid_at?: string | null
          period_label: string
          status?: string
        }
        Update: {
          amount_clp?: number
          concept?: string
          created_at?: string
          due_date?: string
          id?: never
          member_id?: string
          organization_id?: number
          paid_at?: string | null
          period_label?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "membership_dues_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "membership_dues_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organizations: {
        Row: {
          active_members_count: number
          adults_certified_pct: number
          commune_cl: string | null
          created_at: string
          id: number
          level: string
          name: string
          parent_id: number | null
          region_cl: string | null
          slug: string
        }
        ComputedFields: never
        Insert: {
          active_members_count?: number
          adults_certified_pct?: number
          commune_cl?: string | null
          created_at?: string
          id?: never
          level: string
          name: string
          parent_id?: number | null
          region_cl?: string | null
          slug: string
        }
        Update: {
          active_members_count?: number
          adults_certified_pct?: number
          commune_cl?: string | null
          created_at?: string
          id?: never
          level?: string
          name?: string
          parent_id?: number | null
          region_cl?: string | null
          slug?: string
        }
        Relationships: [
          {
            foreignKeyName: "organizations_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      patrol_proposals: {
        Row: {
          author_id: string
          created_at: string
          id: number
          patrol_name: string
          proposal: string
          status: string
          title: string
          unit_id: number
          votes_count: number
        }
        ComputedFields: never
        Insert: {
          author_id: string
          created_at?: string
          id?: never
          patrol_name: string
          proposal: string
          status?: string
          title: string
          unit_id: number
          votes_count?: number
        }
        Update: {
          author_id?: string
          created_at?: string
          id?: never
          patrol_name?: string
          proposal?: string
          status?: string
          title?: string
          unit_id?: number
          votes_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "patrol_proposals_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "patrol_proposals_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          active_role: string
          avatar_initials: string
          branch: string
          created_at: string
          display_name: string
          id: string
          joined_year: number
          member_code: string
          membership_status: string
          membership_year: number
          organization_id: number | null
          patrol_name: string | null
          unit_id: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active_role?: string
          avatar_initials?: string
          branch?: string
          created_at?: string
          display_name: string
          id: string
          joined_year?: number
          member_code: string
          membership_status?: string
          membership_year?: number
          organization_id?: number | null
          patrol_name?: string | null
          unit_id?: number | null
          updated_at?: string
        }
        Update: {
          active_role?: string
          avatar_initials?: string
          branch?: string
          created_at?: string
          display_name?: string
          id?: string
          joined_year?: number
          member_code?: string
          membership_status?: string
          membership_year?: number
          organization_id?: number | null
          patrol_name?: string | null
          unit_id?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["id"]
          },
        ]
      }
      progression_items: {
        Row: {
          achieved_at: string | null
          area: string
          branch: string
          description: string
          id: number
          item_type: string
          member_id: string
          progress_pct: number
          status: string
          title: string
          updated_at: string
          validated_by: string | null
        }
        ComputedFields: never
        Insert: {
          achieved_at?: string | null
          area: string
          branch: string
          description: string
          id?: never
          item_type?: string
          member_id: string
          progress_pct?: number
          status?: string
          title: string
          updated_at?: string
          validated_by?: string | null
        }
        Update: {
          achieved_at?: string | null
          area?: string
          branch?: string
          description?: string
          id?: never
          item_type?: string
          member_id?: string
          progress_pct?: number
          status?: string
          title?: string
          updated_at?: string
          validated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "progression_items_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "progression_items_validated_by_fkey"
            columns: ["validated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      safeguarding_reports: {
        Row: {
          channel: string
          contact_preference: string | null
          created_at: string
          id: number
          is_anonymous: boolean
          reporter_id: string | null
          status: string
          summary: string
        }
        ComputedFields: never
        Insert: {
          channel?: string
          contact_preference?: string | null
          created_at?: string
          id?: never
          is_anonymous?: boolean
          reporter_id?: string | null
          status?: string
          summary: string
        }
        Update: {
          channel?: string
          contact_preference?: string | null
          created_at?: string
          id?: never
          is_anonymous?: boolean
          reporter_id?: string | null
          status?: string
          summary?: string
        }
        Relationships: [
          {
            foreignKeyName: "safeguarding_reports_reporter_id_fkey"
            columns: ["reporter_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      service_logs: {
        Row: {
          created_at: string
          hours: number
          id: number
          member_id: string
          organization_partner: string | null
          service_date: string
          summary: string | null
          title: string
          verified: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          hours: number
          id?: never
          member_id: string
          organization_partner?: string | null
          service_date: string
          summary?: string | null
          title: string
          verified?: boolean
        }
        Update: {
          created_at?: string
          hours?: number
          id?: never
          member_id?: string
          organization_partner?: string | null
          service_date?: string
          summary?: string | null
          title?: string
          verified?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "service_logs_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      units: {
        Row: {
          branch: string
          created_at: string
          id: number
          meeting_location: string | null
          meeting_schedule: string | null
          name: string
          organization_id: number
        }
        ComputedFields: never
        Insert: {
          branch: string
          created_at?: string
          id?: never
          meeting_location?: string | null
          meeting_schedule?: string | null
          name: string
          organization_id: number
        }
        Update: {
          branch?: string
          created_at?: string
          id?: never
          meeting_location?: string | null
          meeting_schedule?: string | null
          name?: string
          organization_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "units_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const
