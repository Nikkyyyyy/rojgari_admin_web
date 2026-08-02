import type { IconType } from 'react-icons'
import {
  MdAcUnit,
  MdBuild,
  MdCleaningServices,
  MdComputer,
  MdElectricalServices,
  MdFormatPaint,
  MdHandyman,
  MdHomeRepairService,
  MdLocalShipping,
  MdPestControl,
  MdPlumbing,
  MdTv,
  MdYard,
} from 'react-icons/md'
import { normalizeFlutterIconName } from '../constants/categoryIconOptions'
import type { CategoryIconKey } from '../types/dashboard'

const knownCategoryIcons: Record<string, IconType> = {
  plumbing: MdPlumbing,
  electrical: MdElectricalServices,
  electrical_services: MdElectricalServices,
  mechanic: MdBuild,
  build: MdBuild,
  gardening: MdYard,
  yard: MdYard,
  cleaning: MdCleaningServices,
  cleaning_services: MdCleaningServices,
  carpentry: MdHandyman,
  handyman: MdHandyman,
  painting: MdFormatPaint,
  format_paint: MdFormatPaint,
  ac_repair: MdAcUnit,
  ac_unit: MdAcUnit,
  computer_repair: MdComputer,
  computer: MdComputer,
  tv_repair: MdTv,
  tv: MdTv,
  appliance_repair: MdHomeRepairService,
  home_repair_service: MdHomeRepairService,
  pest_control: MdPestControl,
  home_shifting: MdLocalShipping,
  local_shipping: MdLocalShipping,
}

export function resolveKnownCategoryIconComponent(iconKey: CategoryIconKey): IconType | null {
  return knownCategoryIcons[normalizeFlutterIconName(iconKey)] ?? null
}
