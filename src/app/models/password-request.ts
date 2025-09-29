
export class PasswordRequest {
    currentPass: string;
    newPass: string;

    constructor(currentPass: string, newPass: string) {
        this.currentPass = currentPass;
        this.newPass = newPass;
    }
}