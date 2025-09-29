import { Category } from "./category";
import { Image } from "./image";
import { User } from "./user";

export class Program {
    idProgram: number;
    programName: string;
    description: string;
    programPrice: number;
    level: string;
    duration: number;
    location: string;
    instructorInformation: string;
    phone: string;
    creator: User;
    videoUrl: string;
    completed: boolean;
    pictures: Image[];
    category: Category;

    constructor(idProgram: number, programName: string, description: string, programPrice: number, level: string, duration: number, location: string, instructorInformation: string, phone: string, creator: User, videoUrl: string, completed: boolean, pictures: Image[], category: Category) {
            this.idProgram = idProgram;
            this.programName = programName;
            this.description = description;
            this.programPrice = programPrice;
            this.level = level;
            this.duration = duration;
            this.location = location;
            this.instructorInformation = instructorInformation;
            this.phone = phone;
            this.creator = creator
            this.videoUrl = videoUrl;
            this.completed = completed;
            this.pictures = pictures;
            this.category = category;
        }
}