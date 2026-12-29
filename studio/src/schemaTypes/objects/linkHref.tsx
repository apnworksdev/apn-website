import {type ChangeEvent, type FocusEvent, useState} from 'react'
import {defineField, set, unset, type StringInputProps} from 'sanity'

// Writing each character into the document makes the portable text editor
// rebuild the link and close this popover. Keep the draft local until blur.
function LinkHrefInput(props: StringInputProps) {
  const {elementProps, onChange, value = ''} = props
  const [draft, setDraft] = useState(value)

  return props.renderDefault({
    ...props,
    value: draft,
    elementProps: {
      ...elementProps,
      value: draft,
      onChange: (event: ChangeEvent<HTMLInputElement>) => {
        setDraft(event.currentTarget.value)
      },
      onBlur: (event: FocusEvent<HTMLInputElement>) => {
        const next = event.currentTarget.value.trim()
        if (next !== value) {
          onChange(next ? set(next) : unset())
        }
        elementProps.onBlur(event)
      },
    },
  })
}

function validateHref(value: string | undefined) {
  if (!value) return true
  if (
    value.startsWith('/') ||
    value.startsWith('#') ||
    value.startsWith('mailto:') ||
    value.startsWith('tel:')
  ) {
    return true
  }
  try {
    const url = new URL(value)
    if (url.protocol === 'http:' || url.protocol === 'https:') return true
  } catch {
    // Not an absolute URL.
  }
  return 'Use a full http(s) URL, a mailto: address, or a site path such as /services'
}

export const linkHrefField = defineField({
  title: 'URL',
  name: 'href',
  type: 'string',
  description: 'Full URL (https://…), a mailto: address, or a site path such as /services.',
  components: {
    input: LinkHrefInput,
  },
  validation: (rule) => rule.custom(validateHref),
})
