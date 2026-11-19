// Skill logo: the official brand mark when the skill has one (Simple Icons, CC0; brand colour adjusted for
// the dark theme), otherwise a neutral category icon. Decorative: the skill name is the visible label.
import type { Skill } from '@/content/skills';
import { brandIcons } from './brandIcons';
import { Icon } from './Icon';

export function SkillMark({ skill }: { skill: Skill }) {
  if ('logo' in skill) {
    const brand = brandIcons[skill.logo];
    return (
      <svg className="icon skill__logo" viewBox="0 0 24 24" fill={brand.onDark} aria-hidden="true" focusable="false">
        <path d={brand.path} />
      </svg>
    );
  }
  return <Icon name={skill.icon} className="skill__icon" />;
}
