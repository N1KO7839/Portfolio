"use client"
import Image from "next/image"
import { useTheme } from "next-themes"

interface changeThemeProps {
  mounted: boolean
  buttonClassName: string
  imageClassName: string
  label?: string
}

const ChangeTheme = ({
  mounted,
  buttonClassName,
  imageClassName,
  label,
}: changeThemeProps) => {
  const { resolvedTheme, setTheme } = useTheme()
  return (
    <button
      className={buttonClassName}
      onClick={() =>
        mounted &&
        (resolvedTheme === "light" ? setTheme("dark") : setTheme("light"))
      }
    >
      <Image
        className={imageClassName}
        width={26}
        height={26}
        src={resolvedTheme === "light" ? "/darkTheme.svg" : "/lightTheme.svg"}
        alt={label ? "" : "Toggle theme"}
      />
      {label && <span>{label}</span>}
    </button>
  )
}

export default ChangeTheme
