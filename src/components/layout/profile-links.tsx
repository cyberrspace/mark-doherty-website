import { ProfileIcon } from "@/components/ui/profile-icon";
import { SmartLink } from "@/components/ui/smart-link";
import { profileList } from "@/data/site-config";

export function ProfileLinks() {
  return (
    <ul className="grid gap-x-10 sm:grid-cols-2">
      {profileList.map((profile) => (
        <li key={profile.id} className="border-b border-brown/20">
          <SmartLink
            href={profile.href}
            aria-label={profile.accessibleLabel}
            className="flex min-h-16 items-center gap-4 text-forest decoration-gold underline-offset-4 hover:underline"
          >
            <ProfileIcon id={profile.id} />
            <span className="text-lg font-medium">{profile.name}</span>
          </SmartLink>
        </li>
      ))}
    </ul>
  );
}
