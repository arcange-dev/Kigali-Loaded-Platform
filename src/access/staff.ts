import type { Access, Where } from 'payload'

type StaffIdentity = {
  id: string | number
  collection?: string
  role?: 'admin' | 'writer'
  canPublishNews?: boolean
  canPublishRealEstate?: boolean
}

export function getStaff(user: unknown): StaffIdentity | null {
  const staff = user as StaffIdentity | null
  return staff?.collection === 'staff' ? staff : null
}

export const adminStaffOnly: Access = ({ req }) => getStaff(req.user)?.role === 'admin'

export const staffSelfOrAdmin: Access = ({ req }) => {
  const staff = getStaff(req.user)
  if (!staff) return false
  if (staff.role === 'admin') return true
  return { id: { equals: staff.id } }
}

export const publicOrOwnedByStaff: Access = ({ req }) => {
  const staff = getStaff(req.user)
  if (!staff) return { _status: { equals: 'published' } } as Where
  if (staff.role === 'admin') return true
  return { author: { equals: staff.id } } as Where
}

export const canCreateNews: Access = ({ req }) => {
  const staff = getStaff(req.user)
  return Boolean(staff && (staff.role === 'admin' || staff.canPublishNews))
}

export const canCreateProperty: Access = ({ req }) => {
  const staff = getStaff(req.user)
  return Boolean(staff && (staff.role === 'admin' || staff.canPublishRealEstate))
}

export const ownContentOrAdmin: Access = ({ req }) => {
  const staff = getStaff(req.user)
  if (!staff) return false
  if (staff.role === 'admin') return true
  return { author: { equals: staff.id } } as Where
}
