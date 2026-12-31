import { memo } from "react";

export const RegularComponent = memo(({ name }) => {
  console.log('RegularComponent перерисован');

  return <div>Привет, {name}!</div>;
});