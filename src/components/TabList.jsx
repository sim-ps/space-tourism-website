import { useRef } from 'react'
import TabButton from './TabButton'

function TabList({
  items,
  selectedItem,
  onSelect,
  onKeyDown: onKeyDownProp,
  getLabel,
  getId,
  getControls,
  getClassName,
  className,
  ariaOrientation = 'horizontal',
  ...rest
}) {
  const tabRefs = useRef([])
  //for keyboard navigation
  const handleKeyDown = (event, index) => {
    const count = items.length
    let newIndex = index

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault()
      newIndex = (index + 1) % count
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault()
      newIndex = (index - 1 + count) % count
    } else if (event.key === 'Home') {
      event.preventDefault()
      newIndex = 0
    } else if (event.key === 'End') {
      event.preventDefault()
      newIndex = count - 1
    } else {
      return
    }
    onSelect(items[newIndex])
    tabRefs.current[newIndex]?.focus()
    if (typeof onKeyDownProp === 'function') {
      try {
        onKeyDownProp(event, newIndex)
      } catch (e) {
        console.error('onKeyDown prop threw', e)
      }
    }
  }

  return (
    <div
      role="tablist"
      aria-orientation={ariaOrientation}
      className={className}
      {...rest}
    >
      {items.map((item, index) => {
        const isActive = item === selectedItem

        return (
          <TabButton
            key={getId(item)}
            ref={(el) => (tabRefs.current[index] = el)}
            id={getId(item, index)}
            isActive={isActive}
            controls={getControls(item, index)}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onSelect(item)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            ariaLabel={getLabel(item, index)}
            className={getClassName(item, isActive)}
          >
            {getLabel(item, index)}
          </TabButton>
        )
      })}
    </div>
  )
}

export default TabList
