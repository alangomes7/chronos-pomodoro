import styles from "./styles.module.css";

type DefaultButtonProps = {
  icon: React.ReactNode;
  colour?: "green" | "red";
} & React.ComponentProps<"button">;

export function DefaultButton({
  icon,
  colour = "green",
  ...props
}: DefaultButtonProps) {
  return (
    <>
      <button className={`${styles.button} ${styles[colour]}`} {...props}>
        {icon}
      </button>
    </>
  );
}
