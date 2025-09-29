export class AttributeValue {
    id: number;
    attributeName: string;
    value: string;
  
    constructor(id: number, value: string, attributeName: string) {
      this.id = id;
      this.value = value;
      this.attributeName = attributeName;
    }
  }
  