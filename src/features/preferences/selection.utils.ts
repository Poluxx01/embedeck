export const toggleValue = <Value>(selected: readonly Value[], value: Value) => selected.includes(value)
  ? selected.filter((candidate) => candidate !== value)
  : [
      ...selected,
      value,
    ];

export const toggleKeepingOne = <Value>(selected: readonly Value[], value: Value) => {
  const next = toggleValue(selected, value);

  return next.length > 0
    ? next
    : [
        ...selected,
      ];
};
