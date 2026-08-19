export interface ButtonProps {
  label: string;
  className?: string;
  onClick?: () => void;
}

export const DefaultButton = ({ label, className = '', ...props }: ButtonProps) => {
  const defaultClassName = `text-base rounded-sm px-2 py-1 text-accent bg-accent-bg border-2 border-solid border-transparent mb-6
  hover:border-accent-border transition-[border-color] duration-300
  focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2
  `;

  return (
    <button type="button" className={[ defaultClassName, className ].join(' ')} {...props} >
      {label}
    </button>
  );
};