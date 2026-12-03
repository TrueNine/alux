Feature: ALUX support in Magpie

  Scenario: Install ALUX from GitHub with its tools and middleware
    Given the repository is tagged as a Magpie plugin
    And the root package manifest declares the committed middleware entry in .magpie-plugin/
    When Magpie installs the repository
    Then Magpie loads the middleware from the package manifest
    And Magpie loads the existing ALUX tool server from the server export

  Scenario: Keep middleware behavior opt-in and scoped
    Given the middleware is enabled
    When an eligible request reaches Magpie
    Then ALUX instructions are injected only when configured
    And configured agent and model filters are respected

  Scenario: Build middleware outputs when its TypeScript source is staged
    Given .magpie-plugin/alux.middleware.ts has staged changes
    When the pre-commit hook runs
    Then tsdown builds alux.middleware.js and alux.middleware.d.ts in .magpie-plugin/
    And the hook force-stages both generated files

  Scenario: Ignore unstaged middleware source changes
    Given .magpie-plugin/alux.middleware.ts has only unstaged changes
    When the pre-commit hook runs
    Then middleware outputs are not rebuilt

  Scenario: Block commits when middleware outputs cannot be built
    Given .magpie-plugin/alux.middleware.ts has staged changes
    When tsdown fails
    Then the pre-commit hook fails
    And the hook does not stage stale middleware outputs

  Scenario: Keep generated outputs aligned with staged middleware source
    Given .magpie-plugin/alux.middleware.ts has both staged and unstaged changes
    When the pre-commit hook runs
    Then the hook fails and asks for the remaining source changes to be staged or stashed
