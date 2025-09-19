import { task } from "../pages/todo";

describe("add task name", () => {
  const tsk = new task();
  beforeEach(() => {
    cy.visit("http://localhost:5173/");
  });
  it("should add new task", () => {
    tsk.addToDoList();
  });
  it("Should check a checkbox", () => {
    tsk.checkboxtest();
  });
});
