# StudioFindingCounts

Findings per severity, all of them counted.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **float** | Errors. | 
**warning** | **float** | Warnings. | 
**info** | **float** | Infos. | 

## Example

```python
from coa_control_plane_server.models.studio_finding_counts import StudioFindingCounts

# TODO update the JSON string below
json = "{}"
# create an instance of StudioFindingCounts from a JSON string
studio_finding_counts_instance = StudioFindingCounts.from_json(json)
# print the JSON string representation of the object
print(StudioFindingCounts.to_json())

# convert the object into a dict
studio_finding_counts_dict = studio_finding_counts_instance.to_dict()
# create an instance of StudioFindingCounts from a dict
studio_finding_counts_from_dict = StudioFindingCounts.from_dict(studio_finding_counts_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


