# OntologyVersionSummary

One published ontology version.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**version** | **float** | Version number, unique and increasing within the namespace. | 
**status** | [**OntologyVersionStatus**](OntologyVersionStatus.md) |  | 
**parent_version** | **float** | Version this one was built on; absent for a first version. | [optional] 
**ontology_id** | **str** | Ontology IRI shared by every version in the namespace. | 
**source** | **str** | How the version was produced: &#x60;PROPOSAL&#x60; (accept) or &#x60;BOOTSTRAP&#x60; (captured from a pre-versioning namespace). | 
**source_proposal_id** | **str** | Proposal whose accept produced this version. | [optional] 
**created_by** | **str** | Principal that published the version. | [optional] 
**created_at** | **str** | ISO-8601 timestamp of publication. | [optional] 
**diff_summary** | [**OntologyDiffSummary**](OntologyDiffSummary.md) |  | [optional] 
**error** | **str** | Failure reason when &#x60;status&#x60; is &#x60;PUBLISH_FAILED&#x60;. | [optional] 

## Example

```python
from coa_control_plane_server.models.ontology_version_summary import OntologyVersionSummary

# TODO update the JSON string below
json = "{}"
# create an instance of OntologyVersionSummary from a JSON string
ontology_version_summary_instance = OntologyVersionSummary.from_json(json)
# print the JSON string representation of the object
print(OntologyVersionSummary.to_json())

# convert the object into a dict
ontology_version_summary_dict = ontology_version_summary_instance.to_dict()
# create an instance of OntologyVersionSummary from a dict
ontology_version_summary_from_dict = OntologyVersionSummary.from_dict(ontology_version_summary_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


