export class UserHasProgramRequest {
    programId: number;
    userId: number;
    isFinished: boolean;
    startDate: Date;

    constructor(programId: number, userId: number, isFinished: boolean, startDate?: Date) {
      this.programId = programId;
      this.userId = userId;
      this.isFinished = isFinished;
      this.startDate = startDate || new Date();
    }
  }
  