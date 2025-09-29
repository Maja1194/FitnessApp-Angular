import { Image } from "./image";
import { ImageRequest } from "./image-request";

export class ProgramRequest {
    programName: string;
    description: string;
    programPrice: number;
    level: string;
    duration: number;
    location: string;
    videoUrl?: string;
    instructorInformation: string;
    phone: string;
    id_category: number;
    userId: number;
    pictures: Image[];

    constructor(
        programName: string,
        description: string,
        programPrice: number,
        level: string,
        duration: number,
        location: string,
        instructorInformation: string,
        phone: string,
        videoUrl: string,
        id_category: number,
        userId: number,
        pictures: Image[]
      ) {
        this.programName = programName;
        this.description = description;
        this.programPrice = programPrice;
        this.level = level;
        this.duration = duration;
        this.location = location;
        this.instructorInformation = instructorInformation;
        this.phone = phone;
        this.videoUrl = videoUrl;
        this.id_category = id_category;
        this.userId = userId;
        this.pictures = pictures;
      }
  }
  