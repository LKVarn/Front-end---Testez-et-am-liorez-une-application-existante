import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Student, StudentService } from '../../core/service/student.service';

@Component({
  selector: 'app-student-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './studentDetails.component.html',
  styleUrl: './studentDetails.component.css'
})
export class StudentDetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private studentService = inject(StudentService);

  student: Student | null = null;
  isLoading = true;
  errorMessage = '';

  ngOnInit(): void {
    const studentId = this.route.snapshot.paramMap.get('id');

    if (!studentId) {
      this.errorMessage = 'Identifiant de l’étudiant manquant.';
      this.isLoading = false;
      return;
    }

    this.studentService.getStudentById(studentId).subscribe({
      next: (student) => {
        this.student = student;
        this.isLoading = false;
      },
      error: (error: unknown) => {
        console.error('Student loading failed:', error);
        this.errorMessage = 'Impossible de charger les informations de cet étudiant.';
        this.isLoading = false;
      }
    });
  }
}
