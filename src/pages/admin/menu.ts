import {
  CircleUser, HeartHandshake, Landmark, Mail, Megaphone, Newspaper, Scale, Settings2,
  Store, Users, Wallet, type LucideIcon,
} from "lucide-react";
import { CmsMenuKey } from "../../types/desa";
import { CMS_MENU_META, STAFF_DASHBOARD_PATH } from "../../config/staffRoles";

export const menuIcons: Record<CmsMenuKey, LucideIcon> = {
  profil: CircleUser, surat: Mail, penduduk: Users, bansos: HeartHandshake, berita: Newspaper,
  pengumuman: Megaphone, umkm: Store, hukum: Scale, lembaga: Landmark, anggaran: Wallet, tampilan: Settings2,
};

export const menuPath = (key: CmsMenuKey) => `${STAFF_DASHBOARD_PATH}/${CMS_MENU_META[key].slug}`;
