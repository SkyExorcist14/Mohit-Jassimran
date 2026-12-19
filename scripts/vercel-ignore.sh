#!/bin/bash
# Vercel "Ignored Build Step" (wired up in vercel.json).
# Exit 0 = skip this project's build, exit 1 = build it.
#
# Normally every push rebuilds all four invite sites. To rebuild only some,
# put a tag in the commit message, e.g.
#   [only:reception]
#   [only:reception,groom-first]
# Names: classic, groom-first, reception, wedding-reception,
# sangeet-wedding-reception.
# Anything unclear falls back to building, so a site is never left stale.

tags=$(printf '%s' "$VERCEL_GIT_COMMIT_MESSAGE" | grep -o '\[only:[^]]*\]' | head -n 1 | sed -e 's/^\[only://' -e 's/\]$//' -e 's/ //g')
if [ -z "$tags" ]; then
  echo "No [only:...] tag in the commit message: building."
  exit 1
fi

variant=$(printf '%s' "${NEXT_PUBLIC_INVITE_VARIANT:-}" | tr -d ' ')
if [ -z "$variant" ]; then
  if [ "$VERCEL_PROJECT_PRODUCTION_URL" = "invitev4.vercel.app" ]; then
    variant="classic"
  else
    echo "Can't tell which invite version this project is: building to be safe."
    exit 1
  fi
fi

case ",$tags," in
  *",$variant,"*) echo "Commit is tagged for '$variant': building."; exit 1 ;;
  *) echo "Commit is tagged [only:$tags]; this project is '$variant': skipping."; exit 0 ;;
esac
