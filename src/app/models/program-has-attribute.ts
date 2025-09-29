import { AttributeValue } from "./attribute-value";


export class ProgramHasAttribute {
  id: number;
  value: string;
  attribute: AttributeValue;

  constructor(id: number, value: string, attribute: AttributeValue) {
    this.id = id;
    this.value = value;
    this.attribute = attribute;
  }
}
