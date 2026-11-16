// TODO: add logic & structure of language picker
export function LanguagePicker() {
  return (
    <button
      type="button"
      aria-label="Zmień język"
      className="size-7 rounded-full overflow-hidden ring-1 ring-white/30 cursor-pointer"
    >
      <span className="block size-full bg-linear-to-b from-white from-50% to-red-600 to-50%" />
    </button>
  )
}
