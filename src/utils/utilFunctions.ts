export const firstName = (fullName: string): string => {
  if (!fullName) return '';
  const index = fullName.indexOf(' ');
  return index !== -1 ? fullName.substring(0, index) : fullName;
}


export const formatDateMask = (value: string): string => {
  // Remove tudo o que não for dígito
  const cleanValue = value.replace(/\D/g, '');

  // Limita a 8 dígitos (DDMMAAAA)
  const truncated = cleanValue.slice(0, 8);

  // Aplica a formatação DD/MM/AAAA progressivamente
  if (truncated.length <= 2) {
    return truncated;
  }
  if (truncated.length <= 4) {
    return `${truncated.slice(0, 2)}/${truncated.slice(2)}`;
  }
  return `${truncated.slice(0, 2)}/${truncated.slice(2, 4)}/${truncated.slice(4)}`;
}


export const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
  const allowedKeys = [
      'Backspace',
      'Delete',
      'Tab',
      'Escape',
      'Enter',
      'ArrowLeft',
      'ArrowRight',
      'Home',
      'End'
  ]

  if(allowedKeys.includes(e.key)) return

  if(e.ctrlKey || e.metaKey) return

  if(!/^[0-9]$/.test(e.key)) e.preventDefault()
}


export const formatPhoneNumber = (phone:string)=>{
  const digits = phone.replace(/\D/g, '')

  if(digits.length <= 10){
      return digits.replace(/^(\d{2})(\d{4})(\d{0,4})$/, '($1) $2-$3')
  }

  return digits.replace(/^(\d{2})(\d{5})(\d{0,4})$/, '($1) $2-$3')
}


export const convertDate = (dateString:string)=>{
  if(!dateString) return ''

  if(dateString.includes('/')) return dateString

  const splitDate = dateString.split('-')

  return `${splitDate[1]}/${splitDate[1]}/${splitDate[0]}`
}

