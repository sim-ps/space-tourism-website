import { forwardRef } from 'react'

const TabButton = forwardRef(function TabButton(
  {
    id,
    children,
    className,
    isActive,
    controls,
    ariaLabel,
    tabIndex,
    onClick,
    onKeyDown,
    ...rest
  },
  ref,
) {
  return (
    <button
      ref={ref}
      id={id}
      role="tab"
      aria-selected={isActive}
      aria-controls={controls}
      aria-label={ariaLabel}
      tabIndex={tabIndex}
      onClick={onClick}
      onKeyDown={onKeyDown}
      className={className}
      {...rest}
    >
      {children}
    </button>
  )
})

export default TabButton
