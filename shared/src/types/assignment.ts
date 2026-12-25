export type SubmissionType = 'link' | 'file';

// Row of the assignments table.
export interface Assignment {
  id: number;
  semester_id: number;
  title: string;
  // Markdown.
  description: string;
  // ISO 8601 UTC.
  due_at: string;
  max_marks: number;
  is_team: boolean;
  submission_type: SubmissionType;
  created_at: string;
  //ASG3
  late_penalty_percent_per_day: number;
  hard_cutoff_at: string | null;
  
}

export interface AssignmentInput {
  semester_id?: number;
  title: string;
  description: string;
  due_at: string;
  max_marks: number;
  is_team: boolean;
  submission_type: SubmissionType;
  //ASG3

    late_penalty_percent_per_day: number;
  hard_cutoff_at: string | null;
}



export type AssignmentUpdateInput = Omit<AssignmentInput, 'semester_id'>;

export interface DeleteAssignmentResult {
  deleted: true;
}
