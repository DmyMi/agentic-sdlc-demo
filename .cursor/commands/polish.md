# Polish Command

## Overview

The `/polish` command refines code quality by improving documentation, organization, and maintainability without altering functionality. It focuses on structural improvements and code clarity while preserving existing logic.

## Steps

1. **Add Detailed JSDoc Documentation**
   - Add comprehensive JSDoc comments to the selected component
   - Document all component props with type information and descriptions
   - Include component purpose and usage context in the main JSDoc block

2. **Organize Imports**
   - Sort all imports alphabetically within their groups
   - Group imports into two categories:
     - Built-in imports (Node.js, React, etc.)
     - Local imports (relative paths, aliased imports)
   - Maintain clear separation between import groups

3. **Extract Magic Values**
   - Identify any magic numbers or hardcoded strings in the code
   - Extract magic numbers to named constants with descriptive names
   - Extract hardcoded strings to constants or configuration objects
   - Place constants at the top of the file or in an appropriate constants section

4. **Preserve Logic**
   - Do not modify any business logic or component behavior
   - Only make structural and documentation improvements
   - Ensure the component's functionality remains unchanged after polishing

