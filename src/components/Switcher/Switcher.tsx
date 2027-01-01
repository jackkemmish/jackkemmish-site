import type { ComponentType } from 'react'
import styles from './Switcher.module.css'

type Option = { value: string; label: string; Icon?: ComponentType }

export function Switcher({
    legend,
    name,
    options,
    value,
    onChange,
}: {
    legend: string
    name: string
    options: Option[]
    value: string
    onChange: (value: string) => void
}) {
    return (
        <fieldset className={styles.switcher}>
            <legend className="visually-hidden">{legend}</legend>
            {options.map(({ value: option, label, Icon }) => (
                <label
                    key={option}
                    className={Icon ? styles.option : styles.textOption}
                    data-option={option}
                    title={Icon && label}
                >
                    <input
                        type="radio"
                        name={name}
                        value={option}
                        checked={option === value}
                        onChange={() => onChange(option)}
                    />
                    {Icon && <Icon />}
                    <span className={Icon && 'visually-hidden'}>{label}</span>
                </label>
            ))}
        </fieldset>
    )
}
