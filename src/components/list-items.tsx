import * as React from "react";

export function ListItems({ children }: { children: React.ReactNode }) {
  return React.Children.toArray(children).map((child, index) => (
    <li key={React.isValidElement(child) ? child.key : index}>{child}</li>
  ));
}
