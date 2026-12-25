# StudioStructuredCheck

What structured queries (Ontop and NL-to-SQL) cannot answer in the draft, and the names they keep using. A class is mapped when it is the `rr:class` of the subject map of a TriplesMap; a property is mapped when a PredicateObjectMap names it with `rr:predicate`, or with an `rr:predicateMap` whose `rr:constant` is the property. Read from the draft alone, except `mapsNoTable`, `removedMappedClasses` and `removedMappedProperties`, which compare it with the version it was built on.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**unmapped_classes** | [**StudioStructuredGroup**](StudioStructuredGroup.md) |  | 
**unmapped_properties** | [**StudioStructuredGroup**](StudioStructuredGroup.md) |  | 
**label_differs** | [**StudioStructuredGroup**](StudioStructuredGroup.md) |  | 
**multi_table_classes** | [**StudioStructuredGroup**](StudioStructuredGroup.md) |  | 
**removed_mapped_classes** | [**StudioStructuredGroup**](StudioStructuredGroup.md) |  | 
**removed_mapped_properties** | [**StudioStructuredGroup**](StudioStructuredGroup.md) |  | 
**maps_no_table** | **bool** | True when the draft maps no table although the version it was built on mapped at least one: structured queries are off once it is deployed. | 
**error** | **str** | Fixed message (\&quot;The table mappings of the version the draft was built on could not be read.\&quot;) when that version could not be read, in which case &#x60;mapsNoTable&#x60; is false and &#x60;removedMappedClasses&#x60; and &#x60;removedMappedProperties&#x60; are empty; absent otherwise. | [optional] 
**error_code** | **str** | The code of &#x60;error&#x60;, &#x60;BASE_MAPPING_UNREADABLE&#x60;; absent when that version was read. | [optional] 

## Example

```python
from coa_control_plane_server.models.studio_structured_check import StudioStructuredCheck

# TODO update the JSON string below
json = "{}"
# create an instance of StudioStructuredCheck from a JSON string
studio_structured_check_instance = StudioStructuredCheck.from_json(json)
# print the JSON string representation of the object
print(StudioStructuredCheck.to_json())

# convert the object into a dict
studio_structured_check_dict = studio_structured_check_instance.to_dict()
# create an instance of StudioStructuredCheck from a dict
studio_structured_check_from_dict = StudioStructuredCheck.from_dict(studio_structured_check_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


