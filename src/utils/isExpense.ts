import type { Expense } from "../types";

export function isExpense(value: unknown): value is Expense{
  if (typeof value !== "object" ||  value === null){
    return false;
  }
  if (!("id" in value)){
    return false;
  }
  if (typeof value.id !== "number"){
    return false;
  }
  if (!("name" in value)){
    return false;
  }
  if (typeof value.name !== "string"){
    return false;
  }
  if (!("summary" in value )){
    return false;
  }
  if (typeof value.summary !== "number"){
    return false;
  }
  if(!Number.isFinite(value.summary) || value.summary <= 0){
    return false;
  }
    if (!("data" in value)){
    return false;
  }
  if (typeof value.data !== "string"){
    return false;
  }
  if (!("category" in value)) {
  return false;
}

return (
  typeof value.category === "string" &&
  value.category.trim().length > 0
);
}