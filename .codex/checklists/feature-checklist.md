# Feature Checklist

Use this for new gameplay or content features.

- Player-facing behavior is documented before implementation ends.
- Keyboard controls are supported and mapped through the shared input layer.
- Gamepad and touch implications were considered, even if they are deferred.
- Animation hooks and audio hooks were identified.
- Save or progression impact was reviewed.
- Performance impact was reviewed for browser and mobile targets.
- Edge cases were reviewed:
  - pause and resume
  - checkpoint interaction
  - death during feature use
  - scene transition cleanup
- Mobile implications were reviewed:
  - safe area
  - touch target readability
  - orientation handling
- Feature does not break the main route for any required animal.
