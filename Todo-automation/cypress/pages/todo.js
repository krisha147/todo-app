export class task {
  taskName = "input[placeholder='Add todo']";
  button = ".add-form > button";
  checkbox = "label > input";
  list = ".todo-item";

  randomNum = Math.floor(Math.random() * 1000);
  task = "My task" + this.randomNum;

  addToDoList = () => {
    cy.get(this.taskName).type(this.task);
    cy.get(this.button).click();
    cy.get(this.list).last().should("contain.text", this.task);
  };
  checkboxtest = () => {
    cy.get(this.checkbox).eq(0).check().should("be.checked");
  };
}
