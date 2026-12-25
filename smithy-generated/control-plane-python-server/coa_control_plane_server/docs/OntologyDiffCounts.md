# OntologyDiffCounts

Added, removed and changed IRI counts for one kind of schema element.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**added** | **float** | Number of IRIs added. | [optional] 
**removed** | **float** | Number of IRIs removed. | [optional] 
**changed** | **float** | Number of IRIs whose triples changed. | [optional] 

## Example

```python
from coa_control_plane_server.models.ontology_diff_counts import OntologyDiffCounts

# TODO update the JSON string below
json = "{}"
# create an instance of OntologyDiffCounts from a JSON string
ontology_diff_counts_instance = OntologyDiffCounts.from_json(json)
# print the JSON string representation of the object
print(OntologyDiffCounts.to_json())

# convert the object into a dict
ontology_diff_counts_dict = ontology_diff_counts_instance.to_dict()
# create an instance of OntologyDiffCounts from a dict
ontology_diff_counts_from_dict = OntologyDiffCounts.from_dict(ontology_diff_counts_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


