import clsx from 'clsx'

function PageHeading({ number, children, className, ...rest }) {
  return (
    <h1
      className={clsx(
        'lg:col-span-2 md:place-self-start text-preset-6-mobile md:text-preset-5-tablet lg:text-preset-5 uppercase font-condensed',
        className,
      )}
      {...rest}
    >
      <span className="text-white/50 pe-6">{number}</span>
      {children}
    </h1>
  )
}

export default PageHeading
