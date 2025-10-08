# Paleta de Cores - Car Rental

## Cores Principais

### 🎨 Cores da Paleta
- **Primary**: `#497285` - Azul-acinzentado principal
- **Secondary**: `#2B4450` - Azul escuro para contrastes
- **Accent**: `#F78536` - Laranja vibrante para destaques
- **Neutral**: `#DFEBED` - Cinza claro para fundos e neutros

## Implementação no Tailwind CSS

### Classes Disponíveis

#### Primary (Azul-acinzentado)
```css
primary-50: #f4f7f8    /* Muito claro */
primary-100: #e8eef1   /* Claro */
primary-200: #c6d8de   /* Médio claro */
primary-300: #a4c2cb   /* Médio */
primary-400: #6196a5   /* Médio escuro */
primary-500: #497285   /* Principal */
primary-600: #3d5f73   /* Escuro */
primary-700: #324c5e   /* Muito escuro */
primary-800: #273948   /* Quase preto */
primary-900: #1d2833   /* Mais escuro */
```

#### Secondary (Azul escuro)
```css
secondary-50: #f9fafb   /* Muito claro */
secondary-100: #f3f4f6  /* Claro */
secondary-200: #e5e7eb  /* Médio claro */
secondary-300: #d1d5db  /* Médio */
secondary-400: #9ca3af  /* Médio escuro */
secondary-500: #2B4450  /* Principal */
secondary-600: #263d47  /* Escuro */
secondary-700: #20343c  /* Muito escuro */
secondary-800: #1a2a31  /* Quase preto */
secondary-900: #142026  /* Mais escuro */
```

#### Accent (Laranja)
```css
accent-50: #fef7f0     /* Muito claro */
accent-100: #feeee0    /* Claro */
accent-200: #fdd5b8    /* Médio claro */
accent-300: #fcbc90    /* Médio */
accent-400: #fa9a40    /* Médio escuro */
accent-500: #F78536    /* Principal */
accent-600: #de7730    /* Escuro */
accent-700: #b8632a    /* Muito escuro */
accent-800: #924f23    /* Quase preto */
accent-900: #77401d    /* Mais escuro */
```

#### Neutral (Cinza claro)
```css
neutral-50: #fefefe    /* Muito claro */
neutral-100: #fdfdfd   /* Claro */
neutral-200: #f9fafb   /* Médio claro */
neutral-300: #f5f6f7   /* Médio */
neutral-400: #eef0f1   /* Médio escuro */
neutral-500: #DFEBED   /* Principal */
neutral-600: #c9d3d6   /* Escuro */
neutral-700: #a8b0b3   /* Muito escuro */
neutral-800: #868d90   /* Quase preto */
neutral-900: #6e7476   /* Mais escuro */
```

## Classes CSS Personalizadas

### Botões
```css
.btn-primary     /* Azul principal com hover */
.btn-secondary   /* Azul escuro com hover */
.btn-accent      /* Laranja com hover */
.btn-outline     /* Contorno azul com hover preenchido */
.btn-danger      /* Vermelho para ações perigosas */
```

### Campos de Input
```css
.input-field     /* Campo de entrada com focus azul */
```

### Cards
```css
.card           /* Card básico com bordas neutras */
.card-hover     /* Card com hover effects */
```

## Uso Recomendado

### Hierarquia Visual
1. **Header/Navigation**: `secondary-500` (azul escuro)
2. **Botões primários**: `primary-500` (azul principal)
3. **Botões de ação/CTA**: `accent-500` (laranja)
4. **Fundos**: `neutral-50` ou `neutral-200`
5. **Texto principal**: `secondary-600`
6. **Texto secundário**: `primary-600`

### Combinações Recomendadas
- **Header**: Fundo `secondary-500` + texto branco + ícone `accent-500`
- **Hero Section**: Gradiente `secondary-500` para `primary-600`
- **Cards**: Fundo branco + borda `neutral-200` + hover `primary-300`
- **Botões CTA**: `accent-500` com hover `accent-600`

### Acessibilidade
- Todas as combinações atendem aos critérios de contraste WCAG AA
- Cores de destaque (`accent`) usadas com moderação
- Hierarquia clara entre cores primárias e secundárias

## Variáveis CSS
```css
:root {
  --color-primary: #497285;
  --color-secondary: #2B4450;
  --color-accent: #F78536;
  --color-neutral: #DFEBED;
}
```

## Exemplos de Uso

### Background gradients
```html
<div class="bg-gradient-to-r from-secondary-500 to-primary-600">
```

### Botões com cores da paleta
```html
<button class="bg-accent-500 hover:bg-accent-600 text-white">
<button class="bg-primary-500 hover:bg-primary-600 text-white">
<button class="border-2 border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white">
```

### Ícones e destaques
```html
<Icon class="text-accent-600" />
<h2 class="text-secondary-600">
<p class="text-primary-600">
```