# ProposalStatus

Proposal status.  ``inducing`` is the FIRST in-flight state: the induction was triggered and a background worker is building the ontology. A stub proposal row is written at trigger time (so the run is visible in the proposals list immediately and survives a browser refresh); the same row is upserted to ``pending`` when the worker finishes, or to ``failed`` if it errors. Clients poll ``ListProposals`` to observe the transition.  ``accepting`` is a later in-flight state: the user submitted ``AcceptProposal`` and a background worker is publishing the proposal as the namespace's next immutable ontology version, merged onto the newest version (a proposal open in the Ontology designer is published as its draft, which becomes the whole next version). Publishing changes nothing that is served. The status then flips to ``accepted`` with ``publishedVersion``, or to ``accept_failed`` with ``acceptError`` giving the reason. A deployment of the published version starts right after the accept unless ``deploy`` was false (``autoDeployId`` with its ``autoDeployStatus``, or ``autoDeployHeld`` when it could not start), and ``DeployOntologyVersion`` deploys the version otherwise. A failed publish leaves serving untouched, so an ``accept_failed`` proposal is re-acceptable: the client may submit ``AcceptProposal`` again once the cause is resolved. Clients poll ``GetProposal`` to observe the transitions.  ``embeddings_sync`` is no longer entered. The accept pipeline before ontology versions set it while the embeddings it had written became searchable; a proposal still in it counts as an accept in progress.

## Enum

* `INDUCING` (value: `'inducing'`)

* `PENDING` (value: `'pending'`)

* `ACCEPTING` (value: `'accepting'`)

* `EMBEDDINGS_SYNC` (value: `'embeddings_sync'`)

* `ACCEPTED` (value: `'accepted'`)

* `ACCEPT_FAILED` (value: `'accept_failed'`)

* `REJECTED` (value: `'rejected'`)

* `CANCELLED` (value: `'cancelled'`)

* `UPDATED` (value: `'updated'`)

* `FAILED` (value: `'failed'`)

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


