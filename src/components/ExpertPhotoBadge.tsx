/**
 * Подпись эксперта поверх фото. Текст в разметке один раз, вид переключают классы
 * .expert-badge в src/index.css: одна пилюля на 360–767 px и от 1024 px,
 * отдельные пилюли друг под другом на телефонах уже 360 px и на 768–1023 px.
 */
const Role = () => (
  <span className="text-foreground/80">ex-Sales Director <span className="text-accent">P&amp;G</span></span>
);
const Dot = () => <span className="expert-badge__dot h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />;
const Comma = () => <span className="sr-only">, </span>;

type ExpertPhotoBadgeProps = {
  className?: string;
  /** inline — плашка стоит отдельным блоком (например, над фото на телефоне), а не поверх снимка. */
  inline?: boolean;
  /** Подпись становится единственным H1 страницы и получает вторую строку с ролью (только главная). */
  withH1?: boolean;
};

export const ExpertPhotoBadge = ({ className = "", inline = false, withH1 = false }: ExpertPhotoBadgeProps) => {
  const Tag = withH1 ? "h1" : "div";
  return (
    <div className={inline ? `flex justify-center gap-1.5 ${className}` : `absolute inset-x-0 bottom-3 z-10 flex px-3 sm:bottom-4 sm:px-4 ${className}`}>
      <Tag className="expert-badge">
        <span className="expert-badge__row">
          <span className="expert-badge__part">Василий Мещеряков</span>
          {withH1 && <Comma />}
          <Dot />
          <span className="expert-badge__part"><Role /></span>
        </span>
        {withH1 && (
          <>
            <Comma />
            <span className="expert-badge__part expert-badge__line"><span>консультант по&nbsp;личным</span>{" "}<span>и&nbsp;семейным финансам</span></span>
          </>
        )}
      </Tag>
    </div>
  );
};
