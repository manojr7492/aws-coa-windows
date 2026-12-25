# OntologyDiffSummary

Change summary of a version against its parent version.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**classes** | [**OntologyDiffCounts**](OntologyDiffCounts.md) |  | [optional] 
**object_properties** | [**OntologyDiffCounts**](OntologyDiffCounts.md) |  | [optional] 
**datatype_properties** | [**OntologyDiffCounts**](OntologyDiffCounts.md) |  | [optional] 

## Example

```python
from coa_control_plane_server.models.ontology_diff_summary import OntologyDiffSummary

# TODO update the JSON string below
json = "{}"
# create an instance of OntologyDiffSummary from a JSON string
ontology_diff_summary_instance = OntologyDiffSummary.from_json(json)
# print the JSON string representation of the object
print(OntologyDiffSummary.to_json())

# convert the object into a dict
ontology_diff_summary_dict = ontology_diff_summary_instance.to_dict()
# create an instance of OntologyDiffSummary from a dict
ontology_diff_summary_from_dict = OntologyDiffSummary.from_dict(ontology_diff_summary_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


