import { SectionHeader } from '@/components/common/SectionHeader'
import { SelectCard } from '@/components/cards/SelectCard'
import { CardSkeleton } from '@/components/loaders/CardSkeleton'
import { useLocations } from '@/features/home/useLocations'
import { useProperties } from '@/features/home/useProperties'
import { useAppStore } from '@/store/appStore'

interface LocationPropertyFlowProps {
  step: 'location' | 'property' | 'done'
  onStepChange: (step: 'location' | 'property' | 'done') => void
}

export function LocationPropertyFlow({
  step,
  onStepChange,
}: LocationPropertyFlowProps) {
  const {
    selectedLocationId,
    selectedPropertyId,
    setLocation,
    setProperty,
  } = useAppStore()
  const { data: locations, isLoading: loadingLoc } = useLocations()
  const { data: properties, isLoading: loadingProp } =
    useProperties(selectedLocationId)

  if (step === 'location') {
    return (
      <>
        <SectionHeader title="Select Location" subtitle="Choose your city" />
        {loadingLoc ? (
          <CardSkeleton />
        ) : (
          <div className="grid gap-3">
            {locations?.map((loc) => (
              <SelectCard
                key={loc.id}
                title={loc.name}
                selected={selectedLocationId === loc.id}
                onClick={() => {
                  setLocation(loc.id)
                  onStepChange('property')
                }}
              />
            ))}
          </div>
        )}
      </>
    )
  }

  if (step === 'property') {
    return (
      <>
        <SectionHeader
          title="Select Property"
          subtitle="Choose PG building"
          action={
            <button
              type="button"
              className="text-sm font-medium text-indigo-600"
              onClick={() => onStepChange('location')}
            >
              Back
            </button>
          }
        />
        {loadingProp ? (
          <CardSkeleton />
        ) : (
          <div className="grid gap-3">
            {properties?.map((prop) => (
              <SelectCard
                key={prop.id}
                title={prop.name}
                selected={selectedPropertyId === prop.id}
                onClick={() => {
                  setProperty(prop.id)
                  onStepChange('done')
                }}
              />
            ))}
          </div>
        )}
      </>
    )
  }

  return null
}
